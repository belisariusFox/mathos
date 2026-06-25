import { type ReactNode } from 'react'
import { Tex } from './Tex'
import { C } from '../theme'

// Lexer a PASSATA SINGOLA: math inline ($...$) e markdown (**bold**, *italic*,
// `code`) allo stesso livello. Bold/italic ri-scansionano il contenuto, così la
// matematica può stare DENTRO l'emphasis (*...$x$...*) senza spezzarsi.
// Delimitatori sbilanciati restano testo grezzo: niente crash.
const TOKEN = /\$([^$]+)\$|\*\*([\s\S]+?)\*\*|\*([\s\S]+?)\*|`([^`]+?)`/g

function lex(text: string, kb: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  let i = 0
  let m: RegExpExecArray | null
  const re = new RegExp(TOKEN.source, 'g')
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const key = `${kb}-${i++}`
    if (m[1] !== undefined) out.push(<Tex key={key} tex={m[1]} />)
    else if (m[2] !== undefined) out.push(<strong key={key}>{lex(m[2], key)}</strong>)
    else if (m[3] !== undefined) out.push(<em key={key}>{lex(m[3], key)}</em>)
    else out.push(<code key={key} style={{ fontFamily: C.mono, fontSize: '.92em', color: C.soft }}>{m[4]}</code>)
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

/** Testo con math inline ($...$) + mini-markdown. */
export function RichText({ text, style }: { text: string; style?: React.CSSProperties }) {
  return <span style={style}>{lex(text, 'r')}</span>
}
