import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { site, social, packages } from '../../shared/links'
import { Action } from '../../shared/ui/Action'
import './footer.css'

const phone = <a href="tel:+27662412155">+27 66 241 2155</a>
const groups: Record<string, string>[] = [
  { Home: '/', Packages: '/packages', Blog: '/blog/', Work: '/work', 'SEO Packages': '/seo' },
  {
    About: '/about',
    Cognexa: '/cognexa',
    Contact: '/contact',
    'How We Work': '/how-we-work',
    FAQ: '/faq',
  },
]
const markets = {
  'Web Design South Africa': '/web-design-south-africa',
  'Web Design Pretoria': '/web-design-pretoria',
  'SEO South Africa': '/seo-south-africa',
  'Web Design Johannesburg': '/web-design-johannesburg',
}

function items(group: Record<string, string>) {
  return Object.entries(group).map(([label, path]) => (
    <a key={path} href={site + path}>
      {label}
    </a>
  ))
}

export function Footer() {
  const target = useRef<SVGSVGElement>(null)
  const [reveal, setReveal] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setReveal(entry.isIntersecting))
    observer.observe(target.current!)
    return () => observer.disconnect()
  }, [])
  return (
    <div className={'closing' + (reveal ? ' visible' : '')}>
      <section className="closing-offer">
        <div>
          <h2>
            Your free website,
            <br />
            built in code.
          </h2>
          <p>
            We build it free, then from R499 a month to host it and look after it. No contract.
            Bigger projects are priced on your brief.
          </p>
          <Action href={packages}>See the packages</Action>
          <p>Or call {phone}</p>
          <p>
            Just need a website? <a href={packages}>See our packages</a>
          </p>
          <small>Centurion, Gauteng · We reply within 24 hours</small>
        </div>
        <svg
          ref={target}
          className="closing-mark"
          viewBox="0 0 1024 225"
          fill="currentColor"
          fillRule="evenodd"
          role="img"
          aria-label="Xero"
        >
          <g className="closing-guides" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M0 -660V885M137 -660V885M272 -660V885M409 -660V885M545 -660V885M681 -660V885M818 -660V885M955 -660V885" />
            <path d="M-510 -68H1150M-510 0H1150M-510 112H1150M-510 181H1150M-510 225H1150M-510 294H1150" />
            <circle cx="128" cy="112" r="450" strokeDasharray="18 16" />
          </g>
          <use href="/wordmark.svg#x" />
          {['e', 'r', 'o'].map((letter) => (
            <use className="closing-letter" key={letter} href={'/wordmark.svg#' + letter} />
          ))}
        </svg>
      </section>
      <footer>
        <nav aria-label="Footer">
          {groups.map((group) => (
            <div key={Object.keys(group)[0]}>{items(group)}</div>
          ))}
          <div>
            <strong>Markets</strong>
            {items(markets)}
            {phone}
          </div>
          <details open>
            <summary>Links</summary>
            {items({ Blog: '/blog/', 'Web Design Prices': '/web-design-prices-south-africa' })}
            <div>
              {Object.entries({
                ...social,
                Sortlist: 'https://www.sortlist.com/agency/position-xero',
              }).map(([label, url]) => (
                <a href={url} key={url}>
                  {label}
                </a>
              ))}
            </div>
          </details>
          <div className="footer-contact">
            <a href={site + '/contact'}>
              Contact <ArrowUpRight />
            </a>
            <a href={site + '/contact'}>
              Contact us <ArrowUpRight />
            </a>
            <div>{items({ 'Privacy Policy': '/privacy', Terms: '/terms' })}</div>
          </div>
        </nav>
        <small>© 2026 Position Xero · Centurion, Gauteng, South Africa</small>
      </footer>
    </div>
  )
}
