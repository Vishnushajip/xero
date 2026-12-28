import { projects } from './content'

/** The scroll coordinate is measured in stage heights. Layout and rendering
 * share these stops, independent of the device pixel ratio. */
export const chapters = [
  { label: 'Demand', at: 0.57, from: 0.18 },
  { label: 'Proof', at: 3.72, from: 3.18 },
  { label: 'Position zero', at: 12.4, from: 11.25 },
  { label: 'Calculator', at: 14.5, from: 13.69 },
  { label: 'Method', at: 17.1, from: 16.2 },
  { label: 'Services', at: 21.4, from: 18.9 },
]
export const duration = 27.7
export const galleryStart = chapters[1].at
export const galleryStep = 0.9
export const clamp = (x: number) => Math.max(0, Math.min(1, x))
export function smooth(p: number, start: number, end: number) {
  const t = clamp((p - start) / (end - start))
  return t * t * (3 - 2 * t)
}
export function galleryIndex(p: number) {
  const step = (p - galleryStart) / galleryStep
  const whole = Math.floor(step)
  return Math.min(projects.length - 1, Math.max(0, whole + smooth(step - whole, 0.22, 0.78)))
}

// The first flick turns the extrusion edge-on. It continues through the
// copy, then slows down behind the portfolio and faces front at the wipe.
export function crystalTurn(p: number) {
  const entry = 1.45 * smooth(p, 0.095, 0.36)
  const demand = 1.85 * smooth(p, 0.27, 0.8)
  const story = 3.02 * smooth(p, 0.67, 1.83)
  const gallery = 3.08 * smooth(p, 1.74, 3.23)
  const orbit = 9.45 * clamp((p - 3.23) / 7.4)
  return entry + demand + story + gallery + orbit
}

export function serviceMarquee(p: number) {
  return smooth(p, 18.28, 19.25) * (1 - smooth(p, 19.81, 20.6))
}

// Only settle a panel if the user stops mid-transition. The plateaus stay
// native, so wheel, touch and keyboard gestures remain interruptible.
export function settlePoint(p: number, forward: boolean) {
  const slot = (p - galleryStart) / galleryStep
  if (slot > 0 && slot < projects.length - 1) {
    const fraction = slot - Math.floor(slot)
    if (fraction > 0.22 && fraction < 0.78)
      return galleryStart + (forward ? Math.ceil(slot) : Math.floor(slot)) * galleryStep
  }
  const transitions = [
    [0.1, 0.31],
    [3.22, 3.64],
    [11.12, 11.68],
    [13.45, 14.04],
    [15.98, 16.57],
    [19.78, 20.64],
    [21.82, 22.46],
    [25.12, 25.94],
  ]
  for (const [start, end] of transitions) {
    if (p > start + 0.015 && p < end - 0.015) return forward ? end : start
  }
}

export const windows = {
  intro: [-1, 0, 0.1, 0.235],
  demand: [0.155, 0.32, 1.04, 1.28],
  story: [1.32, 1.75, 2.6, 3.18],
  gallery: [3.01, 3.38, 9.39, 9.98],
  position: [10.76, 11.64, 13.45, 13.9],
  calculator: [13.55, 14.04, 15.98, 16.39],
  method: [16.09, 16.57, 17.49, 18.25],
  web: [19.81, 20.63, 21.82, 22.28],
  seo: [21.97, 22.46, 24.44, 25.31],
  cognexa: [25.14, 25.93, 26.73, 27.47],
} satisfies Record<string, number[]>
export type Layer = keyof typeof windows
export function visibility(p: number, key: Layer) {
  const [enter, show, hide, exit] = windows[key]
  return smooth(p, enter, show) * (1 - smooth(p, hide, exit))
}
