import type { Route } from '../App'
import { C } from '../theme'
import { getSubject } from '../content'

export default function TopicList({ subjectId, setRoute }: { subjectId: string; setRoute: (r: Route) => void }) {
  const subject = getSubject(subjectId)
  if (!subject) return null

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: '44px 48px 80px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: C.dim, fontFamily: C.mono, marginBottom: 16 }}>
        <span style={{ cursor: 'pointer' }} onClick={() => setRoute({ view: 'dashboard' })}>Dashboard</span>
        <span>/</span>
        <span style={{ color: C.lime }}>{subject.name}</span>
      </div>
      <h1 style={{ fontSize: 32, fontWeight: 600, letterSpacing: '-.03em', marginBottom: 6 }}>{subject.name}</h1>
      <p style={{ color: C.sub, fontSize: 15, marginBottom: 30 }}>{subject.desc}</p>

      {subject.topics.length === 0 ? (
        <div style={{ background: C.panel, border: `1px dashed ${C.line2}`, borderRadius: 16, padding: 40, textAlign: 'center', color: C.dim }}>
          Contenuti in arrivo per <strong style={{ color: C.sub }}>{subject.name}</strong>.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }}>
          {subject.topics.map((t, i) => (
            <button
              key={t.id}
              className="subject"
              onClick={() => setRoute({ view: 'topic', subjectId: subject.id, topicId: t.id })}
              style={{ textAlign: 'left', background: C.panel, border: `1px solid ${C.line}`, borderRadius: 16, padding: 22, cursor: 'pointer', fontFamily: 'inherit', color: 'inherit', transition: 'border-color .15s' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, fontFamily: C.mono, color: subject.color, background: subject.color + '1f' }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div style={{ fontSize: 17, fontWeight: 600 }}>{t.title}</div>
              </div>
              <div style={{ fontSize: 13, color: C.dim, lineHeight: 1.5 }}>{t.blurb}</div>
              {t.quiz ? <div style={{ fontSize: 11, color: C.lime, fontFamily: C.mono, marginTop: 12 }}>{t.quiz.questions.length} esercizi</div> : null}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
