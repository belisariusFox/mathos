import type { VizSpec, VizChip } from '../types'
import { FunctionExplorerWidget } from './FunctionExplorer'
import { ParamPlotWidget } from './ParamPlot'
import { RiemannWidget } from './RiemannArea'
import { LimitTableWidget } from './LimitTable'

/**
 * UNICO punto di dispatch viz. Switch esaustivo: aggiungere un VizType senza
 * gestirlo qui è errore di compilazione (il ramo `never`). Aggiungere un widget
 * = una entry qui + il suo file. Aggiungere un TOPIC = solo dati, niente codice.
 */
export function Viz({ spec, height = 360, chips }: { spec: VizSpec; height?: number; chips?: VizChip[] }) {
  switch (spec.type) {
    case 'function-explorer':
      return <FunctionExplorerWidget spec={spec} height={height} chips={chips} />
    case 'param-plot':
      return <ParamPlotWidget spec={spec} height={height} chips={chips} />
    case 'riemann':
      return <RiemannWidget spec={spec} height={height} chips={chips} />
    case 'limit-table':
      return <LimitTableWidget spec={spec} height={height} chips={chips} />
    default: {
      const _exhaustive: never = spec
      return _exhaustive
    }
  }
}
