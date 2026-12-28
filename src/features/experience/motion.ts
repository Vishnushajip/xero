import { gsap } from 'gsap'
import { mountLaunch } from './launchTimeline'
import { createTransitions, setVisibility } from './transitions'
import {
  chapters,
  crystalTurn,
  duration,
  galleryIndex,
  serviceMarquee,
  settlePoint,
  smooth,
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

export function mountMotion({ stage, onProject, onReady, onFallback }: Options) {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)')
  const canvas = stage.querySelector('canvas')!
  const transitions = createTransitions(stage)
  const buttons = stage.querySelectorAll<HTMLButtonElement>('.chapters button')
  const header = stage.querySelector<HTMLElement>('.topbar')!
  const nav = stage.querySelector<HTMLElement>('.chapters')!
  const launch = mountLaunch(stage)
  const frame: SceneFrame = {
    progress: 0,
    time: 0,
    x: 0,
    y: 0,
    reduced: media.matches,
    zoom: 1,
    lens: 0,
  }
  let scene: ReturnType<typeof import('./scene/createScene').createScene> | undefined
  let height = stage.clientHeight,
    width = stage.clientWidth
  let last = -1,
    project = -1,
    dead = false,
    prepared = false,
    ready = false,
    needsFrame = true
  let px = 0,
    py = 0,
    started = 0,
    previous = 0
  let unit = scrollUnit(stage)
  const position = () => Math.min(duration - 1, Math.max(0, window.scrollY / unit))
  const state = { scroll: position() }
  if (frame.reduced || state.scroll > 0) launch.finish()
  let before = state.scroll
  let settleTimer: number | undefined
  const ease = gsap.quickTo(state, 'scroll', { duration: 0.36, ease: 'power2.out' })

  function compose(p: number) {
    const index = galleryIndex(p)
    transitions(p, index, width, launch.state.copy, frame.reduced)
    const light = p >= 11.18 && p < 18.45
    stage.dataset.theme = light ? 'light' : 'dark'
    setVisibility(header, launch.state.header * (1 - smooth(p, 25.02, 25.75)))
    setVisibility(nav, smooth(p, 0.13, 0.32) * (1 - smooth(p, 25.02, 25.75)))
    const selected = chapters.reduce((k, c, i) => (p >= c.from ? i : k), 0)
    buttons.forEach((button, i) => {
      if (i === selected) button.setAttribute('aria-current', 'step')
      else button.removeAttribute('aria-current')
    })
    if (Math.round(index) !== project) {
      project = Math.round(index)
      onProject(project)
    }
    if (stage.dataset.renderer === 'fallback') {
      stage.style.setProperty('--logo-alpha', String(1 - smooth(p, 0.105, 0.195)))
      stage.style.setProperty('--rotation', frame.reduced ? '0rad' : -crystalTurn(p) + 'rad')
      stage.style.setProperty('--marquee', String(serviceMarquee(p)))
      stage.style.setProperty('--crystal', String(1 - smooth(p, 10.8, 11.35)))
    }
  }

  function tick(time: number, delta: number) {
    if (document.hidden) return
    if (!launch.state.complete) {
      launch.advance(delta, prepared, width, height)
      needsFrame = true
    }
    if (launch.state.complete && prepared) reveal()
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
    if (
      !launch.state.complete &&
      launch.state.lens === 0 &&
      launch.state.copy === 0 &&
      previous > 0
    )
      return
    previous = time
    frame.progress = p
    frame.zoom = launch.state.zoom
    frame.lens = launch.state.lens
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
    if (window.scrollY > 0) skipLaunch()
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
    if (frame.reduced) skipLaunch()
    frame.x = frame.y = 0
    reset()
    resize()
  }
  function skipLaunch() {
    if (launch.state.complete) return
    launch.finish()
    needsFrame = true
  }
  function keydown(event: KeyboardEvent) {
    if (event.key === 'Escape' || event.key === 'Tab') skipLaunch()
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
      prepared = true
      onFallback()
      needsFrame = true
    }
  }
  const observer = new ResizeObserver(resize)
  observer.observe(stage)
  window.addEventListener('scroll', scroll, { passive: true })
  window.addEventListener('keydown', keydown)
  window.addEventListener('pointermove', move, { passive: true })
  document.addEventListener('pointerleave', reset)
  media.addEventListener('change', change)
  canvas.addEventListener('webglcontextlost', fallback)
  compose(state.scroll)
  gsap.ticker.add(tick)
  const timeout = window.setTimeout(() => {
    if (!prepared) fallback()
  }, 6000)
  import('./scene/createScene')
    .then(({ createScene }) => {
      if (dead || prepared) return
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
      prepared = true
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
    window.removeEventListener('keydown', keydown)
    window.removeEventListener('pointermove', move)
    document.removeEventListener('pointerleave', reset)
    media.removeEventListener('change', change)
    canvas.removeEventListener('webglcontextlost', fallback)
    scene?.dispose()
  }
}
