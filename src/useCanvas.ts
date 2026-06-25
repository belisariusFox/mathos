import { useEffect, useRef } from 'react'
import { setupCanvas } from './canvas/draw'

/**
 * Canvas statico: ridisegna quando cambiano le `deps` o al resize della finestra.
 * Sostituisce _setup + componentDidUpdate + listener resize del prototipo DC.
 */
export function useCanvas(
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  deps: unknown[],
) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const render = () => {
      const s = setupCanvas(cv)
      if (s) draw(s.ctx, s.w, s.h)
    }
    render()
    window.addEventListener('resize', render)
    return () => window.removeEventListener('resize', render)
    // draw è ricreata a ogni render: le deps esplicite governano il ridisegno.
  }, deps)
  return ref
}
