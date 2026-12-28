import { useLayoutEffect, useRef, useState } from 'react'
import { Loading } from '../../shared/ui/Status'
import { Navigation } from './Navigation'
import { Chapters } from './Chapters'
import { Fallback } from './scene/Fallback'
import { mountMotion, scrollUnit } from './motion'
import { chapters, duration } from './timeline'
import './stage.css'
import './panels.css'

export function Experience() {
  const stage = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [fallback, setFallback] = useState(false)
  const [ready, setReady] = useState(false)
  useLayoutEffect(
    () =>
      mountMotion({
        stage: stage.current!,
        onProject: setActive,
        onReady: () => setReady(true),
        onFallback: () => setFallback(true),
      }),
    [],
  )
  function go(p: number) {
    window.scrollTo({
      top: p * scrollUnit(stage.current!),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }
  return (
    <div className="journey" style={{ height: `calc(${(duration - 1) * 100}svh + 100dvh)` }}>
      <div className="stage" ref={stage} data-renderer={fallback ? 'fallback' : 'webgl'}>
        <canvas aria-hidden hidden={fallback} />
        {fallback && <Fallback />}
        <Navigation go={go} />
        <Chapters active={active} explore={() => go(chapters[0].at)} />
        {!ready && <Loading fullscreen label="Web development & SEO for service businesses." />}
      </div>
    </div>
  )
}
