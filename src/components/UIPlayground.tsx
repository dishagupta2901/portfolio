import { useMemo, useState, type CSSProperties } from 'react'

const themes = {
  dark: { bg: '#0f1219', surface: '#171b26', text: '#eef0f6', muted: '#98a1b8', border: '#2a3042' },
  light: { bg: '#f3f5fa', surface: '#ffffff', text: '#12151d', muted: '#566079', border: '#dde2ee' },
} as const
const accents = [
  { name: 'Blue', hex: '#7c9cff' },
  { name: 'Green', hex: '#34d399' },
  { name: 'Pink', hex: '#f472b6' },
  { name: 'Amber', hex: '#fbbf24' },
]
const densities = { Compact: 8, Cozy: 12, Roomy: 18 } as const
const radii = { Sharp: 4, Rounded: 12, Pill: 22 } as const

function luminance(hex: string) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

function Group<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="pg-group" role="group" aria-label={label}>
      <span className="small muted">{label}</span>
      <div className="pg-seg">
        {options.map((o) => (
          <button key={o} aria-pressed={value === o} className={value === o ? 'is-active' : ''} onClick={() => onChange(o)}>{o}</button>
        ))}
      </div>
    </div>
  )
}

export default function UIPlayground() {
  const [theme, setTheme] = useState<keyof typeof themes>('dark')
  const [accent, setAccent] = useState(accents[0].hex)
  const [density, setDensity] = useState<keyof typeof densities>('Cozy')
  const [radius, setRadius] = useState<keyof typeof radii>('Rounded')

  const t = themes[theme]
  const onAccent = contrast('#ffffff', accent) >= contrast('#0b0d12', accent) ? '#ffffff' : '#0b0d12'
  const ratio = contrast(onAccent, accent)
  const level = ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : 'Fail'

  const style = useMemo(
    () =>
      ({
        '--pg-bg': t.bg, '--pg-surface': t.surface, '--pg-text': t.text, '--pg-muted': t.muted, '--pg-border': t.border,
        '--pg-accent': accent, '--pg-on-accent': onAccent, '--pg-space': `${densities[density]}px`, '--pg-radius': `${radii[radius]}px`,
      }) as CSSProperties,
    [t, accent, onAccent, density, radius],
  )

  return (
    <div className="pg-wrap">
      <div className="pg-preview" style={style}>
        <div className="pg-card">
          <div className="pg-row">
            <strong>Order summary</strong>
            <span className="pg-badge">Draft</span>
          </div>
          <p className="pg-muted">Reusable, accessible components driven only by design tokens.</p>
          <label className="pg-label" htmlFor="pg-in">Promo code</label>
          <input id="pg-in" className="pg-input" placeholder="SAVE10" />
          <div className="pg-row pg-actions">
            <button className="pg-btn primary">Place order</button>
            <button className="pg-btn">Cancel</button>
          </div>
        </div>
      </div>

      <div className="pg-controls">
        <Group label="Theme" options={['dark', 'light'] as const} value={theme} onChange={setTheme} />
        <div className="pg-group" role="group" aria-label="Accent">
          <span className="small muted">Accent</span>
          <div className="pg-swatches">
            {accents.map((a) => (
              <button key={a.hex} className={`swatch ${accent === a.hex ? 'is-active' : ''}`} style={{ background: a.hex }} aria-label={a.name} aria-pressed={accent === a.hex} onClick={() => setAccent(a.hex)} />
            ))}
          </div>
        </div>
        <Group label="Density" options={Object.keys(densities) as (keyof typeof densities)[]} value={density} onChange={setDensity} />
        <Group label="Radius" options={Object.keys(radii) as (keyof typeof radii)[]} value={radius} onChange={setRadius} />
      </div>

      <div className="pg-tokens">
        <pre className="code" aria-label="Current design tokens" tabIndex={0}><code>{`--color-accent:  ${accent};
--color-surface: ${t.surface};
--space-3:       ${densities[density]}px;
--radius-md:     ${radii[radius]}px;`}</code></pre>
        <p className={`pill ${level === 'Fail' ? 'legacy' : 'ok'}`} aria-live="polite">
          Button contrast {ratio.toFixed(1)}:1 · WCAG {level}
        </p>
      </div>
    </div>
  )
}
