import type { LimitTable, VizProps } from '../types'
import { C, fmt } from '../../theme'
import { Tex } from '../../components/Tex'

const DEFAULT_HS = [-0.1, -0.01, -0.001, 0.001, 0.01, 0.1]

export function LimitTableWidget({ spec }: VizProps<LimitTable>) {
  const side = spec.side ?? 'both'
  const hs = (spec.hs ?? DEFAULT_HS)
    .filter((h) => (side === 'both' ? true : side === 'left' ? h < 0 : h > 0))
    // su un lato solo: |h| decrescente → l'ultima riga è la più vicina a c.
    .sort((a, b) => (side === 'both' ? a - b : Math.abs(b) - Math.abs(a)))

  const cell: React.CSSProperties = { padding: '10px 14px', fontFamily: C.mono, fontSize: 14, borderBottom: `1px solid ${C.line}` }

  return (
    <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 12, overflow: 'hidden' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ ...cell, color: C.dim, textAlign: 'left', fontWeight: 600 }}>
              <Tex tex={`x = ${fmt(spec.approach)} + h`} />
            </th>
            <th style={{ ...cell, color: C.dim, textAlign: 'right', fontWeight: 600 }}>
              <Tex tex="f(x)" />
            </th>
          </tr>
        </thead>
        <tbody>
          {hs.map((h, i) => {
            const x = spec.approach + h
            const y = spec.f(x)
            return (
              <tr key={i}>
                <td style={{ ...cell, color: C.sub }}>{fmt(x)}</td>
                <td style={{ ...cell, color: C.lime, textAlign: 'right' }}>{isFinite(y) ? fmt(y) : '—'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
