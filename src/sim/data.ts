/** A fictional, anonymised demo repository. Paths and sizes are illustrative. */
export type Location = { file: string; line: number; symbol: string; why: string }
export type Doc = {
  path: string
  title: string
  tokens: number
  /** Tokens a blind agent would spend exploring this area by reading source. */
  blindTokens: number
  keywords: string[]
  locations: Location[]
}

export const INDEX = { path: 'docs/FEATURE_INDEX.md', tokens: 420 }

export const docs: Doc[] = [
  {
    path: 'docs/flows/order-creation.md',
    title: 'Order creation flow',
    tokens: 780,
    blindTokens: 9200,
    keywords: ['order', 'checkout', 'create', 'submit', 'cart', 'form', 'validation', 'address', 'draft', 'place'],
    locations: [
      { file: 'src/features/orders/OrderForm.tsx', line: 64, symbol: 'handleSubmit', why: 'Builds the payload and calls the API' },
      { file: 'Api/Controllers/OrdersController.cs', line: 38, symbol: 'Create', why: 'Server-side validation and persistence' },
    ],
  },
  {
    path: 'docs/modules/pricing.md',
    title: 'Pricing & totals',
    tokens: 640,
    blindTokens: 7400,
    keywords: ['price', 'pricing', 'total', 'discount', 'coupon', 'code', 'tax', 'rounding', 'currency', 'amount', 'wrong', 'incorrect', 'calculation', 'subtotal', 'cost'],
    locations: [
      { file: 'src/features/orders/pricing/calcTotal.ts', line: 48, symbol: 'applyDiscount', why: 'Client-side preview of the discounted total' },
      { file: 'Api/Services/PricingService.cs', line: 112, symbol: 'ComputeTotal', why: 'Source of truth for totals, tax and rounding' },
    ],
  },
  {
    path: 'docs/flows/bulk-upload.md',
    title: 'Bulk upload flow',
    tokens: 700,
    blindTokens: 8600,
    keywords: ['bulk', 'upload', 'csv', 'import', 'row', 'sku', 'blank', 'skip', 'file', 'spreadsheet', 'batch', 'missing'],
    locations: [
      { file: 'src/features/bulk/parseCsv.ts', line: 27, symbol: 'parseRows', why: 'Row filter drops entries that fail validation' },
      { file: 'Api/Services/BulkImportService.cs', line: 75, symbol: 'ValidateRow', why: 'Server-side rules for required columns' },
    ],
  },
  {
    path: 'docs/modules/auth-session.md',
    title: 'Auth & session',
    tokens: 560,
    blindTokens: 6800,
    keywords: ['login', 'logout', 'logged', 'session', 'token', 'expire', 'expired', '401', 'unauthorized', 'auth', 'sso', 'cookie', 'refresh', 'timeout'],
    locations: [
      { file: 'src/shared/http/client.ts', line: 31, symbol: 'refreshOnUnauthorized', why: 'Retries once after a 401, otherwise signs the user out' },
      { file: 'Api/Startup/AuthConfig.cs', line: 54, symbol: 'ConfigureCookies', why: 'Sliding expiration and cookie lifetime' },
    ],
  },
  {
    path: 'docs/flows/returns.md',
    title: 'Returns workflow',
    tokens: 610,
    blindTokens: 7900,
    keywords: ['return', 'reason', 'dropdown', 'empty', 'damaged', 'refund', 'workflow', 'claim', 'option', 'select'],
    locations: [
      { file: 'src/features/returns/ReasonSelect.tsx', line: 22, symbol: 'useReasons', why: 'Loads and filters the list of return reasons' },
      { file: 'Api/Controllers/ReturnsController.cs', line: 61, symbol: 'GetReasons', why: 'Returns reasons by item condition' },
    ],
  },
]

export const presets = [
  'Order total is wrong after applying a discount code',
  'Bulk upload silently skips rows with a blank SKU',
  'Users get logged out mid-checkout with a 401',
  'Return reason dropdown is empty for damaged items',
]

export type Step = { label: string; detail: string }
export type SkillScenario = {
  id: string
  label: string
  skillMd: string
  steps: Step[]
  diff?: { file: string; lines: string[] }
}

export const skillScenarios: SkillScenario[] = [
  {
    id: 'document',
    label: '/document · after a code change',
    skillMd: `---
name: document
description: Update only the docs affected by a code change
---
1. git diff --name-only <last-documented-sha>
2. Map changed files to docs via FEATURE_INDEX.md
3. Re-read only the changed functions
4. Rewrite just the affected sections
5. Update the index entry and "verified at" sha
6. Check every file:line pointer still resolves`,
    steps: [
      { label: 'Detect change', detail: 'Changed: Api/Services/PricingService.cs (rounding moved to banker’s rounding)' },
      { label: 'Map to docs', detail: 'FEATURE_INDEX.md → docs/modules/pricing.md (1 doc, 640 tokens to refresh)' },
      { label: 'Re-read function', detail: 'Read ComputeTotal only (lines 112–140), not the whole file' },
      { label: 'Rewrite section', detail: 'Updated “Rounding” section; all other sections left untouched' },
      { label: 'Validate pointers', detail: '2/2 file:line pointers resolve; index “verified at” updated' },
    ],
    diff: {
      file: 'docs/modules/pricing.md',
      lines: [
        '- Totals are rounded half-up to 2 decimals.',
        "+ Totals use banker's rounding (MidpointRounding.ToEven) to 2 decimals.",
        '- Source of truth: Api/Services/PricingService.cs:112 ComputeTotal',
        '+ Source of truth: Api/Services/PricingService.cs:118 ComputeTotal',
        '  Verified at: a41c9e2 → 7be03d1',
      ],
    },
  },
  {
    id: 'sync',
    label: '/sync · pull, refresh docs, push',
    skillMd: `---
name: sync
description: Pull latest, refresh docs for what changed, push
---
1. git pull --rebase
2. List files changed since the last sync
3. Run /document for those files only
4. Commit docs separately: "docs: sync <sha>"
5. git push`,
    steps: [
      { label: 'Pull', detail: 'git pull --rebase → 6 commits, 14 files changed' },
      { label: 'Diff since last sync', detail: '14 files → 3 doc areas affected (pricing, returns, auth-session)' },
      { label: 'Run /document', detail: 'Refreshed 3 docs; the other 2 were untouched' },
      { label: 'Commit docs', detail: 'docs: sync 7be03d1 (docs only, kept apart from code)' },
      { label: 'Push', detail: 'Pushed. Docs are current, so the next investigation starts from a fresh index' },
    ],
  },
]
