import type { FunctionExplorer, VizProps } from '../types'
import { useCanvas } from '../../useCanvas'
import { drawExplorer } from '../../canvas/draw'
import { CanvasFrame, Sliders, Readouts, useSliderState } from './common'

export function FunctionExplorerWidget({ spec, height, chips }: VizProps<FunctionExplorer>) {
  const { state, set } = useSliderState(spec.sliders)
  const ref = useCanvas((ctx, w, h) => drawExplorer(ctx, w, h, spec, state), [spec, state])
  return (
    <div>
      <CanvasFrame canvasRef={ref} height={height} chips={chips} />
      {spec.sliders?.length ? <div style={{ marginTop: 16 }}><Sliders sliders={spec.sliders} state={state} set={set} /></div> : null}
      {spec.readouts?.length ? <div style={{ marginTop: 8 }}><Readouts readouts={spec.readouts} state={state} /></div> : null}
    </div>
  )
}
