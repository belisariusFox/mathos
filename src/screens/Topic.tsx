import type { Route } from '../App'
import { C } from '../theme'
import { getSubject, getTopic } from '../content'
import { Blocks } from '../components/BlockRenderer'

export default function TopicView({ subjectId, topicId, setRoute }: { subjectId: string; topicId: string; setRoute: (r: Route) => void }) {
  const subject = getSubject(subjectId)
  const topic = getTopic(subjectId, topicId)
  if (!subject || !topic) return null

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: '36px 48px 80px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: C.dim, fontFamily: C.mono, marginBottom: 14 }}>
        <span style={{ cursor: 'pointer' }} onClick={() => setRoute({ view: 'topics', subjectId })}>{subject.name}</span>
        <span>/</span>
        <span style={{ color: C.lime }}>{topic.title}</span>
      </div>
      <h1 style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-.03em', marginBottom: 6 }}>{topic.title}</h1>
      <p style={{ color: C.sub, fontSize: 15, maxWidth: 680, lineHeight: 1.55, marginBottom: 28 }}>{topic.blurb}</p>

      <Blocks blocks={topic.blocks} />

      {topic.quiz ? (
        <button
          className="ghost-btn"
          onClick={() => setRoute({ view: 'quiz', subjectId, topicId })}
          style={{ marginTop: 28, background: C.raised, color: C.text, border: '1px solid rgba(255,255,255,.12)', borderRadius: 10, padding: '13px 22px', fontSize: 14, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}
        >
          Mettiti alla prova →
        </button>
      ) : null}
    </div>
  )
}
