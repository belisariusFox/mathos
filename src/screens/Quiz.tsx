import { useState } from 'react'
import type { Route } from '../App'
import { C, primaryBtn } from '../theme'
import { getSubject, getTopic } from '../content'
import { RichText } from '../components/RichText'

export default function Quiz({ subjectId, topicId, setRoute }: { subjectId: string; topicId: string; setRoute: (r: Route) => void }) {
  const subject = getSubject(subjectId)
  const topic = getTopic(subjectId, topicId)
  const questions = topic?.quiz?.questions ?? []

  const [qIndex, setQIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const [score, setScore] = useState(0)

  if (!subject || !topic || questions.length === 0) return null

  const q = questions[qIndex]
  const isLast = qIndex === questions.length - 1
  const correct = checked && selected === q.correct

  const doCheck = () => {
    if (selected === null) return
    if (selected === q.correct) setScore((s) => s + 1)
    setChecked(true)
  }
  const doNext = () => {
    if (isLast) setRoute({ view: 'topic', subjectId, topicId })
    else { setQIndex((i) => i + 1); setSelected(null); setChecked(false) }
  }

  const optBase: React.CSSProperties = {
    display: 'flex', alignItems: 'center', gap: 14, padding: '15px 16px', borderRadius: 11,
    fontFamily: 'inherit', fontSize: 15, textAlign: 'left', width: '100%',
    border: '1px solid rgba(255,255,255,.1)', background: C.panel, color: C.text, transition: 'all .12s',
  }

  const optStyle = (i: number) => {
    const sel = selected === i
    if (!checked) {
      if (sel) return { style: { ...optBase, cursor: 'pointer', border: `1px solid ${C.lime}`, background: 'rgba(191,243,94,.08)' }, keyBg: C.lime, keyCol: C.bg, mark: '', markCol: 'transparent' }
      return { style: { ...optBase, cursor: 'pointer' }, keyBg: '#262b33', keyCol: C.dim, mark: '', markCol: 'transparent' }
    }
    if (i === q.correct) return { style: { ...optBase, cursor: 'default', border: `1px solid ${C.green}`, background: 'rgba(111,214,111,.1)' }, keyBg: C.green, keyCol: C.bg, mark: '✓', markCol: C.green }
    if (sel) return { style: { ...optBase, cursor: 'default', border: `1px solid ${C.red}`, background: 'rgba(224,107,107,.1)' }, keyBg: C.red, keyCol: C.bg, mark: '✕', markCol: C.red }
    return { style: { ...optBase, cursor: 'default', opacity: 0.5 }, keyBg: '#262b33', keyCol: C.dim, mark: '', markCol: 'transparent' }
  }

  const progress = ((qIndex + (checked ? 1 : 0)) / questions.length) * 100

  return (
    <div style={{ maxWidth: 680, margin: '0 auto', padding: '44px 48px 80px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: C.dim, fontFamily: C.mono, marginBottom: 14 }}>
        <span style={{ cursor: 'pointer' }} onClick={() => setRoute({ view: 'topic', subjectId, topicId })}>{topic.title}</span>
        <span>/</span>
        <span style={{ color: C.lime }}>Esercizi</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={{ fontSize: 12, color: C.dim, fontFamily: C.mono }}>Domanda {qIndex + 1} / {questions.length}</div>
        <div style={{ fontSize: 12, color: C.lime, fontFamily: C.mono }}>{score} corrette</div>
      </div>
      <div style={{ height: 6, background: '#262b33', borderRadius: 99, overflow: 'hidden', marginBottom: 30 }}>
        <div style={{ height: '100%', borderRadius: 99, background: C.lime, width: `${progress}%` }} />
      </div>
      <h1 style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-.02em', lineHeight: 1.35, marginBottom: 26 }}><RichText text={q.text} /></h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 26 }}>
        {q.opts.map((text, i) => {
          const o = optStyle(i)
          return (
            <button key={i} onClick={() => { if (!checked) setSelected(i) }} style={o.style}>
              <span style={{ width: 26, height: 26, borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: C.mono, fontSize: 13, fontWeight: 600, flexShrink: 0, background: o.keyBg, color: o.keyCol }}>
                {String.fromCharCode(65 + i)}
              </span>
              <span style={{ flex: 1 }}><RichText text={text} /></span>
              <span style={{ fontFamily: C.mono, fontWeight: 700, color: o.markCol }}>{o.mark}</span>
            </button>
          )
        })}
      </div>

      {checked && (
        <div style={{ borderRadius: 12, padding: '16px 18px', marginBottom: 24, border: `1px solid ${correct ? 'rgba(111,214,111,.3)' : 'rgba(224,107,107,.3)'}`, background: correct ? 'rgba(111,214,111,.07)' : 'rgba(224,107,107,.07)', color: correct ? C.green : C.red }}>
          <div style={{ fontWeight: 600, marginBottom: 5 }}>{correct ? 'Corretto!' : 'Non proprio'}</div>
          <RichText text={correct ? q.ok : q.no} style={{ fontSize: 14, color: C.sub, lineHeight: 1.5, display: 'block' }} />
        </div>
      )}

      <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
        {selected !== null && !checked && (
          <button onClick={doCheck} style={{ background: C.raised, color: C.text, border: '1px solid rgba(255,255,255,.14)', borderRadius: 10, padding: '13px 26px', fontSize: 14, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>Verifica</button>
        )}
        {checked && (
          <button onClick={doNext} style={primaryBtn}>{isLast ? 'Concludi' : 'Prossima →'}</button>
        )}
      </div>
    </div>
  )
}
