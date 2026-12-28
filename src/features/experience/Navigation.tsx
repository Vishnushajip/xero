import { useEffect, useRef, useState } from 'react'
import { site, whatsapp, social } from '../../shared/links'
import { Action } from '../../shared/ui/Action'
import { chapters } from './timeline'

const desktop = {
  Packages: '/packages',
  Blog: '/blog/',
  Work: '/work',
  About: '/about',
  Cognexa: '/cognexa',
}
const mobile = {
  Home: '/',
  Packages: desktop.Packages,
  'How we work': '/how-we-work',
  'Web Development': '/web-design-south-africa',
  SEO: '/seo-south-africa',
  'Something more?': '/packages#more',
  Ads: '/packages#more',
  Blog: desktop.Blog,
  Work: desktop.Work,
  About: desktop.About,
  Cognexa: desktop.Cognexa,
}

function Links({ items }: { items: Record<string, string> }) {
  return Object.entries(items).map(([text, path]) => (
    <a key={text} href={path.startsWith('/') ? site + path : path}>
      {text}
    </a>
  ))
}

function Brand() {
  return (
    <a href={site} aria-label="Position Xero home" className="brand">
      <svg viewBox="0 0 22 19" width="22" fill="currentColor" aria-hidden>
        <path d="M0 0H6L11 6.4L16 0H22L14 9.5L22 19H16L11 12.6L6 19H0L8 9.5Z" />
      </svg>
      <span>Position Xero</span>
    </a>
  )
}

export function Navigation({ go }: { go: (p: number) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const resize = () => {
      if (innerWidth > 900) dialog.current?.close()
    }
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])
  return (
    <>
      <header className="topbar">
        <Brand />
        <nav className="desktop-links kicker" aria-label="Primary">
          <Links items={desktop} />
        </nav>
        <Action className="chat" href={whatsapp}>
          WhatsApp us
        </Action>
        <button
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="burger"
          aria-label="Open menu"
          onClick={() => {
            dialog.current?.showModal()
            setOpen(true)
          }}
        />
      </header>
      <dialog
        ref={dialog}
        id="mobile-menu"
        aria-label="Main menu"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget || (e.target as Element).closest('a'))
            dialog.current?.close()
        }}
      >
        <div className="mobile-bar">
          <Brand />
          <button
            className="burger close"
            aria-label="Close menu"
            onClick={() => dialog.current?.close()}
          />
        </div>
        <div className="drawer">
          <nav aria-label="Mobile navigation">
            <Links items={mobile} />
            <a href={whatsapp}>WhatsApp us</a>
          </nav>
          <div>
            <Links items={{ Blog: '/blog/', ...social }} />
          </div>
        </div>
      </dialog>
      <nav aria-label="Chapters" className="chapters">
        {chapters.map(({ label, at }) => (
          <button key={label} className="kicker" onClick={() => go(at)}>
            {label}
          </button>
        ))}
      </nav>
    </>
  )
}
