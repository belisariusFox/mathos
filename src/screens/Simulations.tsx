import { useEffect, useRef, useState } from 'react'
import { C } from '../theme'
import { setupCanvas, drawSim, type SimType } from '../canvas/draw'

const TABS: { id: SimType; label: string }[] = [
  { id: 'neural', label: 'Rete neurale' },
  { id: 'chem', label: 'Reazione chimica' },
]

type Chip = { style: React.CSSProperties; text: string }
const chip = (color: string, text: string, pos: React.CSSProperties): Chip => ({
  text,
  style: {
    position: 'absolute', ...pos, fontFamily: C.mono, fontSize: 11, padding: '5px 9px', borderRadius: 7,
    background: 'rgba(11,13,16,.82)', border: `1px solid ${color}`, color, whiteSpace: 'nowrap', pointerEvents: 'none',
  },
})

const INFO = {
  neural: {
    title: 'Rete neurale · forward pass',
    formula: 'aⱼ = σ( Σ wᵢⱼ·xᵢ + bⱼ )',
    desc: 'Ogni neurone somma gli input pesati, aggiunge un bias e applica una funzione di attivazione σ. Il segnale attraversa gli strati da sinistra (input) a destra (output): è esattamente ciò che accade quando una rete fa una predizione.',
    legend: [['#5bc8f0', 'Neuroni di input'], ['#bff35e', 'Neuroni nascosti'], ['#f0985c', 'Neuroni di output']] as [string, string][],
    chips: [
      chip('#5bc8f0', 'Input · 3 feature', { left: 12, top: '50%', transform: 'translateY(-50%)' }),
      chip('#bff35e', 'Strati nascosti', { left: '50%', top: 12, transform: 'translateX(-50%)' }),
      chip('#f0985c', 'Output · 2 classi', { right: 12, top: '50%', transform: 'translateY(-50%)' }),
      chip('rgba(255,255,255,.55)', '→ propagazione del segnale in avanti', { left: '50%', bottom: 12, transform: 'translateX(-50%)' }),
    ],
  },
  chem: {
    title: 'Reazione chimica · sintesi dell’acqua',
    formula: '2 H₂ + O₂ → 2 H₂O',
    desc: 'Due molecole di idrogeno reagiscono con una di ossigeno. I legami si rompono e gli atomi si ricombinano formando due molecole d’acqua. La materia si conserva: stessi atomi, disposti diversamente.',
    legend: [['#cfd8e2', 'Idrogeno (H)'], ['#e0564b', 'Ossigeno (O)']] as [string, string][],
    chips: [
      chip('#cfd8e2', 'Reagenti · 2H₂ + O₂', { left: 12, top: 12 }),
      chip('#bff35e', 'Prodotti · 2H₂O', { right: 12, top: 12 }),
      chip('rgba(255,255,255,.55)', 'gli atomi si riorganizzano in molecole', { left: '50%', bottom: 12, transform: 'translateX(-50%)' }),
    ],
  },
}

export default function Simulations() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const tRef = useRef(0)
  const [simType, setSimType] = useState<SimType>('neural')
  const [playing, setPlaying] = useState(true)
  const [speed, setSpeed] = useState(0.005)

  const render = () => {
    const cv = canvasRef.current
    if (!cv) return
    const s = setupCanvas(cv)
    if (s) drawSim(s.ctx, s.w, s.h, simType, tRef.current)
  }

  useEffect(() => {
    render()
    window.addEventListener('resize', render)
    let id: number | undefined
    if (playing) {
      id = window.setInterval(() => {
        tRef.current += speed * 5
        if (tRef.current > 1) {
          if (simType === 'neural') tRef.current = 0
          else { tRef.current = 1; setPlaying(false) }
        }
        render()
      }, 40)
    }
    return () => { window.removeEventListener('resize', render); if (id) clearInterval(id) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [simType, playing, speed])

  const pickType = (id: SimType) => { tRef.current = 0; setSimType(id); setPlaying(true) }
  const info = INFO[simType]

  const tabStyle = (active: boolean): React.CSSProperties => ({
    flex: 1, padding: 9, borderRadius: 8, border: `1px solid ${active ? C.lime : 'rgba(255,255,255,.1)'}`,
    fontFamily: C.mono, fontSize: 12, cursor: 'pointer',
    background: active ? 'rgba(191,243,94,.12)' : 'transparent', color: active ? C.lime : C.dim,
  })

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: '36px 48px 80px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-.03em', marginBottom: 6 }}>Simulazioni interattive</h1>
      <p style={{ color: C.sub, fontSize: 15, maxWidth: 640, lineHeight: 1.55, marginBottom: 24 }}>
        Concetti astratti messi in movimento. Avvia la simulazione e osserva: le etichette sul disegno ti dicono sempre cosa stai guardando.
      </p>
      <div style={{ display: 'flex', gap: 8, marginBottom: 22, maxWidth: 420 }}>
        {TABS.map((t) => (
          <button key={t.id} onClick={() => pickType(t.id)} style={tabStyle(simType === t.id)}>{t.label}</button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr .7fr', gap: 24, alignItems: 'start' }}>
        <div style={{ background: C.panelDark, border: `1px solid ${C.line2}`, borderRadius: 16, padding: 18 }}>
          <div style={{ position: 'relative', height: 440, borderRadius: 10, overflow: 'hidden', background: C.bg }}>
            <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
            {info.chips.map((c, i) => (
              <div key={i} style={c.style}>{c.text}</div>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 18 }}>
            <button
              onClick={() => setPlaying((p) => !p)}
              style={{ flex: 1, borderRadius: 10, padding: 12, fontSize: 14, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer', border: playing ? '1px solid rgba(255,255,255,.12)' : 'none', background: playing ? C.raised : C.lime, color: playing ? C.text : C.bg }}
            >
              {playing ? '❙❙ Pausa' : '▶ Avvia'}
            </button>
            <button onClick={() => { tRef.current = 0; render() }} style={{ borderRadius: 10, padding: '12px 18px', fontSize: 14, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer', background: C.raised, color: C.text, border: '1px solid rgba(255,255,255,.12)' }}>↺ Reset</button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
              <span style={{ fontFamily: C.mono, fontSize: 12, color: C.dim, whiteSpace: 'nowrap' }}>velocità</span>
              <input type="range" min={0.001} max={0.015} step={0.001} value={speed} onChange={(e) => setSpeed(parseFloat(e.target.value))} style={{ flex: 1 }} />
            </div>
          </div>
        </div>
        <div>
          <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 12, padding: 20, marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: C.dim, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 10 }}>{info.title}</div>
            <div style={{ fontFamily: C.mono, fontSize: 15, color: C.lime, background: C.bg, borderRadius: 8, padding: 14, textAlign: 'center', marginBottom: 16 }}>{info.formula}</div>
            <p style={{ color: C.sub, fontSize: 14, lineHeight: 1.6 }}>{info.desc}</p>
          </div>
          <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 12, padding: 18 }}>
            <div style={{ fontSize: 11, color: C.dim, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 14 }}>Legenda</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
              {info.legend.map(([color, label]) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 11, fontSize: 13, color: C.soft }}>
                  <span style={{ width: 12, height: 12, borderRadius: '50%', flexShrink: 0, background: color }} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
