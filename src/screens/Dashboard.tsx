import type { Route } from '../App'
import { C } from '../theme'
import { subjects, DEMO_PROGRESS } from '../content'
import { useCanvas } from '../useCanvas'
import { drawParabolaTangent } from '../canvas/draw'

export default function Dashboard({ setRoute }: { setRoute: (r: Route) => void }) {
  const miniRef = useCanvas((ctx, w, h) => drawParabolaTangent(ctx, w, h, 1.4), [])

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: '44px 48px 80px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 34 }}>
        <div>
          <div style={{ fontSize: 13, color: C.dim, fontFamily: C.mono, marginBottom: 8 }}>martedì 24 giugno</div>
          <h1 style={{ fontSize: 32, fontWeight: 600, letterSpacing: '-.03em' }}>Bentornata, Giulia</h1>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 12, padding: '12px 18px', textAlign: 'center' }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.lime, fontFamily: C.mono }}>12</div>
            <div style={{ fontSize: 11, color: C.dim }}>giorni di fila</div>
          </div>
          <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 12, padding: '12px 18px', textAlign: 'center' }}>
            <div style={{ fontSize: 22, fontWeight: 700, fontFamily: C.mono }}>86%</div>
            <div style={{ fontSize: 11, color: C.dim }}>precisione</div>
          </div>
        </div>
      </div>

      <div style={{ background: 'linear-gradient(120deg,#171c14,#14181e)', border: '1px solid rgba(191,243,94,.22)', borderRadius: 18, padding: 26, display: 'flex', gap: 26, alignItems: 'center', flexWrap: 'wrap', marginBottom: 30 }}>
        <div style={{ flex: 1, minWidth: 240 }}>
          <div style={{ fontSize: 12, color: C.lime, fontFamily: C.mono, letterSpacing: '.04em', textTransform: 'uppercase', marginBottom: 10 }}>Riprendi da dove eri</div>
          <h2 style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-.02em', marginBottom: 6 }}>Derivate: la pendenza istantanea</h2>
          <p style={{ color: C.sub, fontSize: 14, lineHeight: 1.5, marginBottom: 18, maxWidth: 440 }}>
            Capisci la derivata come limite del rapporto incrementale, visualizzando la retta tangente che scivola lungo la curva.
          </p>
          <button onClick={() => setRoute({ view: 'topic', subjectId: 'calcolo', topicId: '04-derivata-pendenza' })} style={{ background: C.lime, color: C.bg, border: 'none', borderRadius: 10, padding: '12px 22px', fontSize: 14, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>
            Continua la lezione →
          </button>
        </div>
        <div style={{ width: 280, height: 160, background: C.bg, borderRadius: 12, border: `1px solid ${C.line}`, overflow: 'hidden' }}>
          <canvas ref={miniRef} style={{ width: '100%', height: '100%', display: 'block' }} />
        </div>
      </div>

      <div style={{ fontSize: 13, color: C.dim, fontFamily: C.mono, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 16 }}>Le tue materie</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }}>
        {subjects.map((s) => {
          const progress = DEMO_PROGRESS[s.id] ?? 0
          return (
            <button
              key={s.id}
              className="subject"
              onClick={() => setRoute({ view: 'topics', subjectId: s.id })}
              style={{ textAlign: 'left', background: C.panel, border: `1px solid ${C.line}`, borderRadius: 16, padding: 22, cursor: 'pointer', fontFamily: 'inherit', color: 'inherit', transition: 'border-color .15s' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 11, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 19, fontFamily: C.mono, color: s.color, background: s.color + '1f' }}>{s.glyph}</div>
                  <div>
                    <div style={{ fontSize: 17, fontWeight: 600 }}>{s.name}</div>
                    <div style={{ fontSize: 12, color: C.dim }}>{s.desc}</div>
                  </div>
                </div>
                <div style={{ fontSize: 12, color: C.dim, fontFamily: C.mono }}>{s.topics.length} cap.</div>
              </div>
              <div style={{ height: 6, background: '#262b33', borderRadius: 99, overflow: 'hidden', marginBottom: 8 }}>
                <div style={{ height: '100%', borderRadius: 99, background: s.color, width: `${progress}%` }} />
              </div>
              <div style={{ fontSize: 12, color: C.dim, fontFamily: C.mono }}>{progress}% completato</div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
