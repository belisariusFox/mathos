import { useEffect, useMemo, useState, type RefObject } from 'react'
import type { Slider, Readout, VizState, VizChip } from '../types'
import { C, fmt } from '../../theme'
import { Tex, accentColor } from '../../components/Tex'

/** Stato locale degli slider di un widget, inizializzato da `init`. */
export function useSliderState(sliders?: Slider[]) {
  const init = useMemo(
    () => Object.fromEntries((sliders ?? []).map((s) => [s.id, s.init])) as VizState,
    [sliders],
  )
  const [state, setState] = useState<VizState>(init)
  // Al cambio di topic `sliders` (e quindi `init`) cambia: risincronizza lo stato
  // ai nuovi valori iniziali (useState(init) lo userebbe solo al primo mount).
  useEffect(() => setState(init), [init])
  const set = (id: string, v: number) => setState((s) => ({ ...s, [id]: v }))
  return { state, set }
}

const CORNER: Record<VizChip['corner'], React.CSSProperties> = {
  tl: { left: 12, top: 12 },
  tr: { right: 12, top: 12 },
  bl: { left: 12, bottom: 12 },
  br: { right: 12, bottom: 12 },
}

function Chip({ chip }: { chip: VizChip }) {
  const col = chip.accent ? accentColor[chip.accent] : 'rgba(255,255,255,.45)'
  return (
    <div style={{ position: 'absolute', ...CORNER[chip.corner], fontFamily: C.mono, fontSize: 11, padding: '5px 9px', borderRadius: 7, background: 'rgba(11,13,16,.82)', border: `1px solid ${col}`, color: col, whiteSpace: 'nowrap', pointerEvents: 'none' }}>
      {chip.text}
    </div>
  )
}

/** Contenitore canvas con bordo + overlay chip. */
export function CanvasFrame({ canvasRef, height, chips }: { canvasRef: RefObject<HTMLCanvasElement>; height: number; chips?: VizChip[] }) {
  return (
    <div style={{ position: 'relative', height, borderRadius: 10, overflow: 'hidden', background: C.bg, border: `1px solid ${C.line2}` }}>
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
      {(chips ?? []).map((c, i) => (
        <Chip key={i} chip={c} />
      ))}
    </div>
  )
}

export function Sliders({ sliders, state, set }: { sliders: Slider[]; state: VizState; set: (id: string, v: number) => void }) {
  return (
    <>
      {sliders.map((s) => (
        <div key={s.id} style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: C.mono, fontSize: 13, marginBottom: 7 }}>
            <span style={{ color: C.dim }}><Tex tex={s.label} /></span>
            <span>{fmt(state[s.id] ?? s.init)}</span>
          </div>
          <input type="range" min={s.min} max={s.max} step={s.step} value={state[s.id] ?? s.init} onChange={(e) => set(s.id, parseFloat(e.target.value))} style={{ width: '100%' }} />
        </div>
      ))}
    </>
  )
}

/** Una stat-card (riusata da readouts e dall'area di Riemann). */
export function StatCard({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 12, padding: 16 }}>
      <div style={{ fontSize: 11, color: C.dim, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 8 }}><Tex tex={label} /></div>
      <div style={{ fontSize: 24, fontWeight: 700, color: accent ?? C.text, fontFamily: C.mono }}>{value}</div>
    </div>
  )
}

export function Readouts({ readouts, state }: { readouts: Readout[]; state: VizState }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(readouts.length, 2)},1fr)`, gap: 12 }}>
      {readouts.map((r, i) => (
        <StatCard key={i} label={r.label} value={fmt(r.compute(state))} accent={r.accent ? accentColor[r.accent] : undefined} />
      ))}
    </div>
  )
}
