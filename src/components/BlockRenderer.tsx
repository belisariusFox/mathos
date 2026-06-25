import { useState } from 'react'
import type { Block } from '../content/types'
import { C } from '../theme'
import { Tex } from './Tex'
import { RichText } from './RichText'
import { Viz } from '../content/viz/registry'

const TONE: Record<'info' | 'warn' | 'key', { border: string; bg: string }> = {
  info: { border: 'rgba(91,200,240,.35)', bg: 'rgba(91,200,240,.07)' },
  warn: { border: 'rgba(240,152,92,.35)', bg: 'rgba(240,152,92,.08)' },
  key: { border: 'rgba(191,243,94,.35)', bg: 'rgba(191,243,94,.07)' },
}

function Tabs({ tabs }: { tabs: { label: string; blocks: Block[] }[] }) {
  const [active, setActive] = useState(0)
  return (
    <div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 14, background: C.panel, border: `1px solid ${C.line}`, borderRadius: 10, padding: 4 }}>
        {tabs.map((t, i) => {
          const on = i === active
          return (
            <button key={i} onClick={() => setActive(i)} style={{ flex: 1, padding: 8, borderRadius: 7, border: 'none', fontFamily: 'inherit', fontSize: 12, fontWeight: 600, cursor: 'pointer', background: on ? C.raised : 'transparent', color: on ? C.text : C.dim }}>
              {t.label}
            </button>
          )
        })}
      </div>
      {/* solo il tab attivo è montato: evita N canvas che ridisegnano insieme */}
      <Blocks blocks={tabs[active].blocks} />
    </div>
  )
}

function One({ block }: { block: Block }) {
  switch (block.kind) {
    case 'prose':
      return <RichText text={block.text} style={{ color: C.sub, fontSize: 15, lineHeight: 1.65, display: 'block' }} />

    case 'math':
      return (
        <div>
          <div style={{ background: C.bg, border: `1px solid ${C.line}`, borderRadius: 10, padding: 18 }}>
            <Tex tex={block.tex} display />
          </div>
          {block.caption ? <div style={{ fontSize: 13, color: C.dim, marginTop: 8, textAlign: 'center' }}><RichText text={block.caption} /></div> : null}
        </div>
      )

    case 'callout': {
      const t = TONE[block.tone]
      return (
        <div style={{ border: `1px solid ${t.border}`, background: t.bg, borderRadius: 12, padding: '16px 18px' }}>
          {block.title ? <div style={{ fontWeight: 600, marginBottom: 6, color: C.text }}><RichText text={block.title} /></div> : null}
          <RichText text={block.text} style={{ color: C.sub, fontSize: 14, lineHeight: 1.6, display: 'block' }} />
        </div>
      )
    }

    case 'example':
      return (
        <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 11, color: C.lime, fontFamily: C.mono, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 10 }}>
            {block.title ? <RichText text={block.title} /> : 'Esempio'}
          </div>
          <RichText text={block.text} style={{ color: C.sub, fontSize: 14, lineHeight: 1.6, display: 'block' }} />
          {block.result ? (
            <div style={{ background: C.bg, borderRadius: 10, padding: 14, marginTop: 12 }}>
              <Tex tex={block.result} display />
            </div>
          ) : null}
        </div>
      )

    case 'steps':
      return (
        <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 12, padding: 20 }}>
          {block.title ? <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 14 }}><RichText text={block.title} /></div> : null}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {block.steps.map((s, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div style={{ background: C.bg, borderRadius: 8, padding: '10px 14px' }}><Tex tex={s.tex} /></div>
                {s.note ? <div style={{ fontSize: 13, color: C.dim, paddingLeft: 4 }}><RichText text={s.note} /></div> : null}
              </div>
            ))}
          </div>
        </div>
      )

    case 'table':
      return (
        <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 12, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr>
                {block.head.map((hcell, i) => (
                  <th key={i} style={{ padding: '11px 14px', textAlign: 'left', color: C.dim, fontWeight: 600, borderBottom: `1px solid ${C.line}` }}><RichText text={hcell} /></th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((c, i) => (
                    <td key={i} style={{ padding: '11px 14px', color: C.sub, borderBottom: `1px solid ${C.line}` }}><RichText text={c} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )

    case 'viz':
      return (
        <div style={{ background: C.panelDark, border: `1px solid ${C.line2}`, borderRadius: 16, padding: 18 }}>
          <Viz spec={block.viz} height={block.height ?? 360} chips={block.chips} />
          {block.caption ? <div style={{ fontSize: 13, color: C.dim, marginTop: 12, textAlign: 'center' }}><RichText text={block.caption} /></div> : null}
        </div>
      )

    case 'tabs':
      return <Tabs tabs={block.tabs} />

    default: {
      const _exhaustive: never = block
      return _exhaustive
    }
  }
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {blocks.map((b, i) => (
        <One key={i} block={b} />
      ))}
    </div>
  )
}
