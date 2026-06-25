import type { Riemann, VizProps } from '../types'
import { useCanvas } from '../../useCanvas'
import { drawRiemann, riemannSum } from '../../canvas/draw'
import { fmt } from '../../theme'
import { CanvasFrame, Sliders, StatCard, useSliderState } from './common'

export function RiemannWidget({ spec, height, chips }: VizProps<Riemann>) {
  const { state, set } = useSliderState(spec.sliders)
  const ref = useCanvas((ctx, w, h) => drawRiemann(ctx, w, h, spec, state), [spec, state])

  const n = Math.max(1, Math.round(state.n ?? 8))
  const area = riemannSum(spec, n)

  return (
    <div>
      <CanvasFrame canvasRef={ref} height={height} chips={chips} />
      {spec.sliders?.length ? <div style={{ marginTop: 16 }}><Sliders sliders={spec.sliders} state={state} set={set} /></div> : null}
      <div style={{ display: 'grid', gridTemplateColumns: spec.exact !== undefined ? '1fr 1fr' : '1fr', gap: 12, marginTop: 8 }}>
        <StatCard label="\\text{area} \\approx" value={fmt(area)} accent="#bff35e" />
        {spec.exact !== undefined ? <StatCard label="\\text{valore esatto}" value={fmt(spec.exact)} /> : null}
      </div>
    </div>
  )
}
