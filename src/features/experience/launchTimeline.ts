import { smooth } from './timeline'

// Trace the mark, open the lens, then pull the camera back. Only the
// transition out of the drawing waits for the renderer to be available.
const hold = 1.04
export const launchDuration = 3.05
const glyphs = 'XERO'

export function mountLaunch(stage: HTMLElement) {
  const overlay = stage.querySelector<HTMLElement>('.loader--screen')!
  const caption = overlay.querySelector<HTMLElement>('.draft-caption')!
  const resolved = caption.querySelector('span')!
  const scramble = caption.querySelector('.scramble')!
  const text = caption.dataset.text!
  const cue = stage.querySelector<HTMLElement>('.scroll-cue')!
  const news = stage.querySelector<HTMLElement>('.news')!
  let elapsed = 0
  let lastCode = -1
  const state = { lens: 0, zoom: 1, header: 0, copy: 0, complete: false }

  function writeText(t: number) {
    const code = Math.floor(t * 25)
    if (code === lastCode) return
    lastCode = code
    const n = Math.floor(smooth(t, 0.11, 0.98) * text.length)
    resolved.textContent = text.slice(0, n)
    scramble.textContent = Array.from(text.slice(n), (ch, i) =>
      ch === ' ' ? ' ' : glyphs[(i * i + code * i + code + Math.floor(i / 3)) % 4],
    ).join('')
  }

  function draw(width: number, height: number) {
    const t = elapsed
    const expansion = smooth(t, hold, 1.27)
    const portrait = width < height
    const radius = Math.hypot(width, height) / 2
    const reveal = smooth(t, 1.22, 1.93)
    const phase = t < 1.22 ? 'drawing' : t < 1.93 ? 'lens' : 'pullback'
    if (stage.dataset.launch !== phase) stage.dataset.launch = phase
    const style = overlay.style
    style.setProperty('--guides', String(smooth(t, 0.025, 0.195) * (1 - 0.82 * expansion)))
    style.setProperty('--untraced', String(1 - smooth(t, 0.32, 0.985)))
    style.setProperty('--axis', String(smooth(t, 0.76, 1)))
    style.setProperty('--caption', String(smooth(t, 0.06, 0.14) * (1 - smooth(t, hold, 1.16))))
    style.setProperty('--push', String(1 + expansion * (portrait ? 1.48 : 0.29)))
    style.setProperty('--hole', reveal * radius - 24 + 'px')
    style.opacity = String(1 - smooth(t, 1.7, 1.94))
    if (t < 1.2) writeText(t)
    state.header = smooth(t, 1.56, 1.97)
    state.copy = smooth(t, 1.58, 2.11)
    news.style.opacity = String(smooth(t, 1.63, 2.13))
    cue.style.opacity = String(smooth(t, 1.9, 2.32))
    state.lens = smooth(t, 1.06, 1.24) * (1 - smooth(t, 1.325, 1.94))
    // On a narrow screen let the outer letters enter sooner, then ease
    // through the last few centimetres as the intro copy becomes legible.
    const settle = 1 - smooth(t, 1.49, launchDuration)
    state.zoom = portrait
      ? 1 + 1.56 * (1 - smooth(t, 1.45, 2.6)) ** 2 + 0.255 * settle
      : 1 + 1.12 * settle ** 2
    if (stage.dataset.renderer === 'fallback')
      stage.style.setProperty('--fallback-zoom', String(state.zoom))
  }

  function finish() {
    if (state.complete) return
    state.complete = true
    state.lens = 0
    state.zoom = state.copy = state.header = 1
    news.style.removeProperty('opacity')
    cue.style.removeProperty('opacity')
    stage.style.removeProperty('--fallback-zoom')
    stage.dataset.launch = 'complete'
  }

  return {
    state,
    finish,
    advance(delta: number, prepared: boolean, width: number, height: number) {
      if (state.complete) return
      // Cap long frames so shader compilation cannot consume the reveal.
      elapsed = Math.min(prepared ? launchDuration : hold, elapsed + Math.min(delta, 85) / 1000)
      if (elapsed >= launchDuration) finish()
      else draw(width, height)
    },
  }
}
