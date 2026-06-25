import type { ParamPlot, VizProps } from '../types'
import { useCanvas } from '../../useCanvas'
import { grid, plot } from '../../canvas/draw'
import { C } from '../../theme'
import { Tex } from '../../components/Tex'
import { CanvasFrame, Sliders, Readouts, useSliderState } from './common'

export function ParamPlotWidget({ spec, height, chips }: VizProps<ParamPlot>) {
  const { state, set } = useSliderState(spec.sliders)
  const ref = useCanvas((ctx, w, h) => {
    const m = grid(ctx, w, h, spec.domain[0], spec.domain[1], spec.range[0], spec.range[1])
    plot(ctx, m, spec.build(state), spec.domain[0], spec.domain[1], '#bff35e', 3)
  }, [spec, state])

  return (
    <div>
      <CanvasFrame canvasRef={ref} height={height} chips={chips} />
      {spec.formula ? (
        <div style={{ fontFamily: C.mono, fontSize: 15, color: C.lime, margin: '16px 0', textAlign: 'center', padding: 10, background: C.bg, borderRadius: 8 }}>
          <Tex tex={spec.formula} />
        </div>
      ) : null}
      <div style={{ marginTop: spec.formula ? 0 : 16 }}><Sliders sliders={spec.sliders} state={state} set={set} /></div>
      {spec.readouts?.length ? <div style={{ marginTop: 8 }}><Readouts readouts={spec.readouts} state={state} /></div> : null}
    </div>
  )
}
