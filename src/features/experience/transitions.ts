import { smooth, visibility, windows, type Layer } from './timeline'

export function setVisibility(el: HTMLElement, amount: number) {
  const hidden = amount < 0.001
  const inert = amount < 0.48
  if (el.inert !== inert) el.inert = inert
  if (hidden && el.style.visibility === 'hidden') return
  el.style.visibility = hidden ? 'hidden' : 'visible'
  el.style.opacity = amount.toFixed(3)
}

function turnGallery(
  slides: HTMLElement[],
  p: number,
  index: number,
  width: number,
  reduced: boolean,
) {
  const arrival = 1 - smooth(p, 2.95, 3.62)
  const departure = smooth(p, 9.22, 9.8)
  slides.forEach((slide, i) => {
    // Keep one neighbour on either side, including at the ends of the list.
    const delta = i - index
    const slot = delta - Math.round(delta / slides.length) * slides.length
    const offset = slot + (arrival - departure) * 0.96
    const distance = Math.abs(offset)
    const active = i === Math.round(index)
    const visible = reduced ? active : distance < 1.55
    slide.inert = !active
    slide.style.visibility = visible ? 'visible' : 'hidden'
    if (!visible) return
    slide.style.opacity = String(reduced ? 1 : 1 - smooth(distance, 0.28, 1.55) * 0.84)
    const x = offset * (width < 700 ? 111 : 116)
    const z = -width * 0.29 * distance * distance
    slide.style.transform = reduced
      ? 'none'
      : `translate3d(${x}%,0,${z}px) rotateY(${-offset * 44}deg)`
  })
}

function wipePaper(paper: HTMLElement, p: number, reduced: boolean) {
  const entry = smooth(p, 10.43, 11.48)
  const exit = smooth(p, 17.65, 19.05)
  paper.style.visibility = entry === 0 || exit === 1 ? 'hidden' : 'visible'
  if (entry === 0 || exit === 1) return
  const top = (1 - entry) * 100
  const bottom = (1 - exit) * 100
  const skewIn = reduced ? 0 : 22 * Math.sin(entry * Math.PI)
  const skewOut = reduced ? 0 : 28 * Math.sin(exit * Math.PI)
  paper.style.clipPath = `polygon(0 ${top - skewIn}%,100% ${top + skewIn}%,100% ${bottom - skewOut}%,0 ${bottom + skewOut}%)`
  paper.style.setProperty('--sweep', String(reduced ? 0 : Math.sin(exit * Math.PI)))
}

function moveShowpiece(el: HTMLElement, name: 'web' | 'seo', p: number, reduced: boolean) {
  const entrance = name === 'web' ? smooth(p, 19.62, 21.38) : smooth(p, 21.73, 23.08)
  const exit = name === 'web' ? smooth(p, 21.42, 22.65) : smooth(p, 23.8, 25.34)
  const travel = reduced ? 0 : 1 - entrance - exit
  el.style.setProperty('--travel', String(travel))
  el.style.setProperty('--depth', String(1 - 0.26 * Math.abs(travel)))
}

// Cache node references once. Drive the animated styles from the same scroll
// coordinate as the WebGL scene, without reading layout on each frame.
export function createTransitions(stage: HTMLElement) {
  const paper = stage.querySelector<HTMLElement>('.paper')!
  const slides = Array.from(stage.querySelectorAll<HTMLElement>('[data-slide]'))
  const panels = Array.from(stage.querySelectorAll<HTMLElement>('[data-layer]'), (el) => ({
    el,
    name: el.dataset.layer as Layer,
  }))
  return (p: number, index: number, width: number, copy: number, reduced: boolean) => {
    wipePaper(paper, p, reduced)
    for (const { el, name } of panels) {
      const amount = visibility(p, name) * (name === 'intro' ? copy : 1)
      setVisibility(el, amount)
      el.toggleAttribute('data-showing', amount > 0.06)
      if (!amount) continue
      const direction = p < windows[name][1] ? 1 : -1
      const remaining = reduced ? 0 : 1 - amount
      const rise = name === 'intro' ? 10 : name === 'gallery' || name === 'cognexa' ? 0 : 28
      el.style.transform = `translateY(${direction * remaining * rise}px)`
      if (name === 'calculator' || name === 'position' || name === 'method') {
        el.style.filter = remaining > 0 ? `blur(${remaining * 9}px)` : 'none'
      } else if (name === 'gallery') {
        turnGallery(slides, p, index, width, reduced)
      } else if (name === 'web' || name === 'seo') {
        moveShowpiece(el, name, p, reduced)
      } else if (name === 'cognexa') {
        el.style.setProperty('--spread', String(remaining))
      }
    }
  }
}
