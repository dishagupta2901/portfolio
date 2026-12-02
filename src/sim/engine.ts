import { docs, INDEX, type Doc, type Location } from './data'

export type Call = { tool: string; args: string; tokens: number; note: string; readPath?: string }
export type Result = {
  calls: Call[]
  total: number
  blind: number
  keywords: string[]
  matched: Doc[]
  locations: (Location & { doc: string })[]
  confidence: 'high' | 'medium' | 'low' | 'none'
}

const STOP = new Set(['the', 'a', 'an', 'is', 'are', 'when', 'after', 'with', 'for', 'and', 'or', 'to', 'of', 'in', 'on', 'it', 'not', 'get', 'gets', 'my', 'users', 'user', 'mid', 'this', 'that', 'from', 'but'])
const stem = (w: string) => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w)
const BASE_EXPLORE = 4000
const FALLBACK_BLIND = 9000

export function investigate(text: string): Result {
  const words = Array.from(
    new Set(
      text
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((w) => w && !STOP.has(w))
        .map(stem),
    ),
  )

  const scored = docs
    .map((d) => {
      const kws = new Set(d.keywords.map(stem))
      const hits = words.filter((w) => kws.has(w))
      return { d, hits, score: hits.length }
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)

  const top = scored[0]
  const picked = top ? scored.filter((s, i) => i === 0 || (i < 2 && s.score >= Math.max(1, top.score * 0.5))) : []
  const matched = picked.map((p) => p.d)
  const hitWords = Array.from(new Set(picked.flatMap((p) => p.hits)))
  const query = (hitWords.length ? hitWords : words).join(' ')

  const calls: Call[] = [
    { tool: 'read_doc', args: `{ "path": "${INDEX.path}" }`, tokens: INDEX.tokens, note: 'Always first: maps features to docs', readPath: INDEX.path },
    { tool: 'search_docs', args: `{ "query": "${query}" }`, tokens: 140, note: matched.length ? `${scored.length} doc(s) matched` : '0 docs matched' },
  ]

  const locations: Result['locations'] = []
  if (matched.length) {
    matched.forEach((d) => calls.push({ tool: 'read_doc', args: `{ "path": "${d.path}" }`, tokens: d.tokens, note: d.title, readPath: d.path }))
    matched.forEach((d) => d.locations.forEach((l) => locations.push({ ...l, doc: d.path })))
    locations.slice(0, 3).forEach((l) =>
      calls.push({ tool: 'locate_symbol', args: `{ "file": "${l.file}", "symbol": "${l.symbol}" }`, tokens: 160, note: `reads only ${l.symbol}, not the whole file` }),
    )
  } else {
    calls.push({ tool: 'grep_code', args: `{ "pattern": "${words.slice(0, 3).join('|')}" }`, tokens: 2400, note: 'No doc coverage: falls back to code search' })
  }
  calls.push({ tool: 'report', args: '{ }', tokens: 200, note: 'Returns file:line pointers with reasoning' })

  const total = calls.reduce((n, c) => n + c.tokens, 0)
  const blind = matched.length ? BASE_EXPLORE + matched.reduce((n, d) => n + d.blindTokens, 0) : FALLBACK_BLIND
  const best = top?.score ?? 0
  const confidence: Result['confidence'] = !matched.length ? 'none' : best >= 3 ? 'high' : best === 2 ? 'medium' : 'low'

  return { calls, total, blind, keywords: words, matched, locations: locations.slice(0, 3), confidence }
}
