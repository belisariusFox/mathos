import { useMemo, useState } from 'react'
import { compile } from 'mathjs'
import { C, fmt } from '../theme'
import { useCanvas } from '../useCanvas'
import { grid, plot } from '../canvas/draw'

type Compiled = { evaluate: (scope: Record<string, number>) => unknown }

// Playground a input libero: l'utente scrive f(x) in funzione di x e dei
// parametri a,b,c (tunabili live dagli slider). mathjs compila l'espressione.
export default function Playground() {
  const [expr, setExpr] = useState('a*sin(b*x)+c')
  const [a, setA] = useState(1.4)
  const [b, setB] = useState(1)
  const [c, setC] = useState(0)

  const { code, error } = useMemo<{ code: Compiled | null; error: string | null }>(() => {
    try {
      const c = compile(expr)
      c.evaluate({ x: 0, a: 0, b: 0, c: 0 }) // valida subito
      return { code: c, error: null }
    } catch (e) {
      return { code: null, error: (e as Error).message }
    }
  }, [expr])

  const playRef = useCanvas((ctx, w, h) => {
    if (!code) return
    const m = grid(ctx, w, h, -6, 6, -5, 5)
    plot(ctx, m, (x) => {
      try {
        const y = code.evaluate({ x, a, b, c })
        return typeof y === 'number' ? y : NaN
      } catch {
        return NaN
      }
    }, -6, 6, '#bff35e', 3)
  }, [code, a, b, c])

  // "valido" non basta: l'espressione può compilare ma non dare alcun valore
  // reale agli attuali a,b,c (es. sqrt(b - x^2) con b<0 → grafico vuoto).
  const coverage = useMemo(() => {
    if (!code) return 0
    let n = 0
    for (let i = 0; i <= 60; i++) {
      try {
        const y = code.evaluate({ x: -6 + (12 * i) / 60, a, b, c })
        if (typeof y === 'number' && isFinite(y)) n++
      } catch { /* punto non valutabile */ }
    }
    return n
  }, [code, a, b, c])

  const empty = !error && coverage === 0
  const status = error
    ? { col: C.red, txt: 'espressione non valida' }
    : empty
      ? { col: C.orange, txt: 'nessun valore reale qui — cambia a, b, c' }
      : { col: C.lime, txt: `f(x) = ${expr}` }

  const params: { label: string; value: number; set: (v: number) => void }[] = [
    { label: 'a', value: a, set: setA },
    { label: 'b', value: b, set: setB },
    { label: 'c', value: c, set: setC },
  ]

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: '36px 48px 80px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-.03em', marginBottom: 6 }}>Playground delle funzioni</h1>
      <p style={{ color: C.sub, fontSize: 15, maxWidth: 640, lineHeight: 1.55, marginBottom: 28 }}>
        Scrivi una funzione di <span style={{ fontFamily: C.mono, color: C.text }}>x</span> (e dei parametri <span style={{ fontFamily: C.mono, color: C.text }}>a, b, c</span>) e muovi gli slider: il grafico risponde in tempo reale. Es. <span style={{ fontFamily: C.mono }}>a*x^2 + b*x + c</span>, <span style={{ fontFamily: C.mono }}>a*exp(-x^2)</span>, <span style={{ fontFamily: C.mono }}>sin(a*x)/x</span>.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr .7fr', gap: 24, alignItems: 'start' }}>
        <div style={{ background: C.panelDark, border: `1px solid ${C.line2}`, borderRadius: 16, padding: 18 }}>
          <div style={{ position: 'relative', height: 420, borderRadius: 10, overflow: 'hidden', background: C.bg }}>
            <canvas ref={playRef} style={{ width: '100%', height: '100%', display: 'block' }} />
            <div style={{ position: 'absolute', left: 12, top: 12, fontFamily: C.mono, fontSize: 11, padding: '5px 9px', borderRadius: 7, background: 'rgba(11,13,16,.82)', border: `1px solid ${status.col}`, color: status.col, pointerEvents: 'none' }}>
              {status.txt}
            </div>
          </div>
        </div>
        <div>
          <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 12, padding: 16, marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: C.dim, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 12 }}>f(x) =</div>
            <input
              value={expr}
              onChange={(e) => setExpr(e.target.value)}
              spellCheck={false}
              style={{ width: '100%', background: C.bg, border: `1px solid ${status.col === C.lime ? C.line2 : status.col}`, borderRadius: 8, padding: '11px 12px', color: error ? C.red : C.lime, fontFamily: C.mono, fontSize: 14, outline: 'none' }}
            />
            {error ? <div style={{ fontSize: 12, color: C.red, marginTop: 8, fontFamily: C.mono, lineHeight: 1.4 }}>{error}</div> : null}
          </div>
          <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 12, padding: 18 }}>
            <div style={{ fontSize: 11, color: C.dim, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 14 }}>Parametri</div>
            {params.map((p) => (
              <div key={p.label} style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: C.mono, fontSize: 13, marginBottom: 7 }}>
                  <span style={{ color: C.dim }}>{p.label}</span><span>{fmt(p.value)}</span>
                </div>
                <input type="range" min={-3} max={3} step={0.1} value={p.value} onChange={(e) => p.set(parseFloat(e.target.value))} style={{ width: '100%' }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
