import { gsap } from 'gsap'
import {
  chapters,
  duration,
  galleryIndex,
  settlePoint,
  smooth,
  visibility,
  type Layer,
} from './timeline'
import type { SceneFrame } from './scene/createScene'

// The sticky stage fills the dynamic viewport, but movement uses the small
// viewport unit so hiding browser chrome never skips to another chapter.
export function scrollUnit(stage: HTMLElement) {
  return (stage.parentElement!.offsetHeight - stage.clientHeight) / (duration - 1)
}

type Options = {
  stage: HTMLElement
  onProject: (index: number) => void
  onFallback: () => void
  onReady: () => void
}

function setVisibility(el: HTMLElement, amount: number) {
  const hidden = amount < 0.001
  if (el.inert !== amount < 0.48) el.inert = amount < 0.48
  if (hidden && el.style.visibility === 'hidden') return
  el.style.visibility = hidden ? 'hidden' : 'visible'
  el.style.opacity = amount.toFixed(3)
}

export function mountMotion({ stage, onProject, onReady, onFallback }: Options) {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)')
  const canvas = stage.querySelector('canvas')!
  const layers = Array.from(stage.querySelectorAll<HTMLElement>('[data-layer]'))
  const slides = Array.from(stage.querySelectorAll<HTMLElement>('[data-slide]'))
  const buttons = stage.querySelectorAll<HTMLButtonElement>('.chapters button')
  const header = stage.querySelector<HTMLElement>('.topbar')!
  const nav = stage.querySelector<HTMLElement>('.chapters')!
  const paper = stage.querySelector<HTMLElement>('.paper')!
  const frame: SceneFrame = { progress: 0, time: 0, x: 0, y: 0, reduced: media.matches }
  let scene: ReturnType<typeof import('./scene/createScene').createScene> | undefined
  let height = stage.clientHeight,
    width = stage.clientWidth
  let last = -1,
    project = -1,
    dead = false,
    ready = false,
    needsFrame = true
  let px = 0,
    py = 0,
    started = 0,
    previous = 0
  let unit = scrollUnit(stage)
  const position = () => Math.min(duration - 1, Math.max(0, window.scrollY / unit))
  const state = { scroll: position() }
  let before = state.scroll
  let settleTimer: number | undefined
  const ease = gsap.quickTo(state, 'scroll', { duration: 0.36, ease: 'power2.out' })

  function compose(p: number) {
    for (const el of layers) {
      const name = el.dataset.layer as Layer
      const amount = visibility(p, name)
      setVisibility(el, amount)
      if (!amount) continue
      const rise = (1 - amount) * (frame.reduced ? 0 : 28)
      el.style.transform = 'translateY(' + rise + 'px)'
    }
    const light = p >= 11.18 && p < 18.45
    stage.dataset.theme = light ? 'light' : 'dark'
    const entry = smooth(p, 10.43, 11.48)
    const exit = smooth(p, 17.65, 19.05)
    const edge = frame.reduced ? 0 : 22 * Math.sin(entry * Math.PI)
    paper.style.clipPath = `polygon(0 ${100 * (1 - entry) - edge}%,100% ${100 * (1 - entry) + edge}%,100% ${(1 - exit) * 100}%,0 ${(1 - exit) * 100}%)`
    paper.style.visibility = entry === 0 || exit === 1 ? 'hidden' : 'visible'
    setVisibility(header, 1 - smooth(p, 25.02, 25.75))
    setVisibility(nav, smooth(p, 0.13, 0.32) * (1 - smooth(p, 25.02, 25.75)))
    const selected = chapters.reduce((k, c, i) => (p >= c.from ? i : k), 0)
    buttons.forEach((button, i) => {
      if (i === selected) button.setAttribute('aria-current', 'step')
      else button.removeAttribute('aria-current')
    })
    const index = galleryIndex(p)
    if (Math.round(index) !== project) {
      project = Math.round(index)
      onProject(project)
    }
    if (p > 3 && p < 10) {
      const alpha = smooth(p, 3.14, 3.68) * (1 - smooth(p, 9.22, 9.68))
      slides.forEach((slide, i) => {
        const offset = i - index,
          dist = Math.abs(offset)
        const x = offset * (width < 700 ? 112 : 102)
        slide.style.opacity = String(alpha * (1 - smooth(dist, 0.24, 1.45) * 0.75))
        slide.style.visibility = dist > 1.45 ? 'hidden' : 'visible'
        slide.style.transform = frame.reduced
          ? 'none'
          : `translateX(${x}%) translateZ(${-dist * width * 0.24}px) rotateY(${-34 * offset}deg)`
        if (frame.reduced && Math.round(index) !== i) slide.style.visibility = 'hidden'
        slide.inert = i !== Math.round(index) || alpha < 0.4
      })
    }
    stage.style.setProperty('--logo-alpha', String(1 - smooth(p, 0.08, 0.24)))
    stage.style.setProperty('--rotation', frame.reduced ? '0rad' : -p * 2.44 + 'rad')
  }

  function tick(time: number, delta: number) {
    if (document.hidden) return
    const p = state.scroll
    const changed = Math.abs(p - last) > 0.00001
    if (changed || needsFrame) {
      compose(p)
      last = p
    }
    const dirty = needsFrame
    needsFrame = false
    if (!scene || p >= 25.93 || (p > 11.49 && p < 17.65)) return
    if (!changed && !dirty && (frame.reduced || time - previous < 1 / 32)) return
    previous = time
    frame.progress = p
    frame.time = frame.reduced ? 0 : time - started
    const follow = 1 - Math.exp(-delta * 0.006)
    frame.x += (px - frame.x) * follow
    frame.y += (py - frame.y) * follow
    scene.render(frame)
  }
  function syncScroll() {
    const next = position()
    if (frame.reduced || Math.abs(state.scroll - next) > 2.1 || next >= duration - 1) {
      ease.tween.pause()
      state.scroll = next
    } else ease(next)
  }
  function scroll() {
    syncScroll()
    window.clearTimeout(settleTimer)
    const p = position()
    const destination = settlePoint(p, p > before)
    before = p
    if (destination === undefined || frame.reduced) return
    settleTimer = window.setTimeout(() => {
      if (!stage.querySelector('dialog[open]') && !document.hidden)
        window.scrollTo({ top: destination * unit, behavior: 'smooth' })
    }, 210)
  }
  function resize() {
    width = stage.clientWidth
    height = stage.clientHeight
    unit = scrollUnit(stage)
    scene?.resize(width, height)
    needsFrame = true
    syncScroll()
  }
  function move(e: PointerEvent) {
    if (frame.reduced || e.pointerType === 'touch') return
    px = e.clientX / width - 0.5
    py = e.clientY / height - 0.5
  }
  function reset() {
    px = py = 0
  }
  function change() {
    frame.reduced = media.matches
    frame.x = frame.y = 0
    reset()
    resize()
  }
  function reveal() {
    if (!ready && !dead) {
      ready = true
      onReady()
    }
  }
  function fallback() {
    scene?.dispose()
    scene = undefined
    if (!dead) {
      onFallback()
      reveal()
    }
  }
  const observer = new ResizeObserver(resize)
  observer.observe(stage)
  window.addEventListener('scroll', scroll, { passive: true })
  window.addEventListener('pointermove', move, { passive: true })
  document.addEventListener('pointerleave', reset)
  media.addEventListener('change', change)
  canvas.addEventListener('webglcontextlost', fallback)
  compose(state.scroll)
  gsap.ticker.add(tick)
  const timeout = window.setTimeout(reveal, 2400)
  import('./scene/createScene')
    .then(({ createScene }) => {
      if (dead) return
      if (
        !canvas.getContext('webgl2', {
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
        })
      ) {
        fallback()
        return
      }
      scene = createScene(canvas)
      resize()
      started = gsap.ticker.time
      tick(started, 0)
      reveal()
    })
    .catch(fallback)
  return () => {
    dead = true
    window.clearTimeout(settleTimer)
    clearTimeout(timeout)
    observer.disconnect()
    gsap.ticker.remove(tick)
    ease.tween.kill()
    window.removeEventListener('scroll', scroll)
    window.removeEventListener('pointermove', move)
    document.removeEventListener('pointerleave', reset)
    media.removeEventListener('change', change)
    canvas.removeEventListener('webglcontextlost', fallback)
    scene?.dispose()
  }
}
