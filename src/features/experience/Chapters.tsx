import { type ReactNode } from 'react'
import { ArrowUpRight, Search } from 'lucide-react'
import { Action } from '../../shared/ui/Action'
import { cognexa, packages, site } from '../../shared/links'
import { articles, method, services } from './content'
import type { Layer } from './timeline'
import { Calculator } from './Calculator'
import { Gallery, Preview } from './Gallery'

function Panel({ name, children }: { name: Layer; children: ReactNode }) {
  return (
    <section data-layer={name} className={'panel panel--' + name}>
      {children}
    </section>
  )
}

function Intro({ explore }: { explore: () => void }) {
  return (
    <Panel name="intro">
      <div className="intro-copy scrim">
        <p className="kicker">Specialists in</p>
        <h2>
          Web design
          <br />
          <span className="accent">and SEO.</span>
        </h2>
        <p>Websites that bring in enquiries, and search work that gets you found.</p>
        <Action className="mobile-cta" href={packages}>
          See the packages
        </Action>
      </div>
      <aside className="news">
        <h3>News</h3>
        {articles.map(([date, label, slug]) => (
          <a key={date} href={site + '/blog/' + slug}>
            <time>{date}</time>
            {label}
          </a>
        ))}
      </aside>
      <button className="scroll-cue kicker" onClick={explore}>
        Scroll to explore
      </button>
    </Panel>
  )
}

function Demand() {
  return (
    <>
      <Panel name="demand">
        <div className="demand-copy scrim">
          <h1>
            Web design and SEO
            <br />
            <span className="accent">for South African businesses</span>
          </h1>
          <p>
            For South African service businesses: websites that turn visitors into enquiries, and
            SEO that gets you found on Google and in AI answers. Ads for leads sooner.
          </p>
          <ul>
            {['Web development', 'Search & AI visibility', 'Lead systems'].map((t) => (
              <li className="kicker" key={t}>
                {t}
              </li>
            ))}
          </ul>
          <p>
            Position zero is the answer above the answers: the snippet Google reads out, the source
            ChatGPT names.
          </p>
          <Action href={packages}>Your website built free: see the packages</Action>
        </div>
      </Panel>
      <Panel name="story">
        <div className="story-copy scrim">
          <p>Right now, someone within 16 km of you is searching for exactly what you do.</p>
          <p>They’ll call whoever looks like the answer.</p>
          <p>
            Today that’s an ad, a map pin, and increasingly a sentence an AI wrote about your
            competitor.
          </p>
          <span className="kicker accent">Position zero is where that decision gets made</span>
        </div>
      </Panel>
    </>
  )
}

function Paper() {
  return (
    <div className="paper">
      <Panel name="position">
        <h2>Position zero</h2>
        <ol>
          {[
            'Every enquiry is tracked.',
            'Reports show cost per lead.',
            'We judge the work by enquiries.',
          ].map((t, i) => (
            <li key={t}>
              <span className="kicker">0{3 - i}</span>
              <strong>{t}</strong>
            </li>
          ))}
        </ol>
        <p>
          Position zero is the answer above the answers. That’s where we put service businesses.
        </p>
      </Panel>
      <Panel name="calculator">
        <Calculator />
      </Panel>
      <Panel name="method">
        <h2>The first 90 days</h2>
        <ol>
          {method.map(([label, body], i) => (
            <li key={label}>
              <h3 className="kicker">
                0{i + 1} / {label}
              </h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
        <p>Written down before you sign. No twelve-month lock-in.</p>
      </Panel>
    </div>
  )
}

function Showpiece({ search }: { search: boolean }) {
  return (
    <div className="showpiece" aria-hidden>
      <div>
        <strong>{search ? 'Position Zero' : 'Hand-built'}</strong>
        <span> {search ? 'Named source in AI answers' : 'Every call • Form tracked'}</span>
      </div>
      {search ? (
        <div className="search-graphic">
          <p>
            <Search size={16} /> emergency plumber near me
          </p>
          <div>
            ✧ AI Overview<strong> ↗ Your business</strong>
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      ) : (
        <div className="screens">
          <Preview index={5} />
          <div>
            <Preview index={5} />
          </div>
        </div>
      )}
    </div>
  )
}
function Services() {
  return (
    <>
      <Panel name="serviceTitle">
        <span aria-hidden="true">Services</span>
      </Panel>
      {services.map(({ label, title, body, note }, i) => (
        <Panel key={label} name={i === 0 ? 'web' : 'seo'}>
          <Showpiece search={i === 1} />
          <div className="service-copy scrim">
            <p className="kicker">{label}</p>
            <h2>{title}</h2>
            <p>{body}</p>
            <small>{note}</small>
          </div>
        </Panel>
      ))}
      <Panel name="cognexa">
        <div>
          <h2 className="kicker accent">Where our AI search work comes from</h2>
          <a className="cognexa-title" href={cognexa}>
            Cognexa
            <ArrowUpRight />
          </a>
          <p>
            We build AI systems for a living at our second company,{' '}
            <a className="accent" href={cognexa}>
              cognexa.co.za
            </a>
            . That’s why we include search optimisation for ChatGPT, Perplexity and Google AI
            Overviews in every project.
          </p>
        </div>
        <ul className="kicker">
          <li>Automation</li>
          <li>AI search optimisation</li>
          <li>Custom AI builds</li>
        </ul>
      </Panel>
    </>
  )
}

export function Chapters({ active, explore }: { active: number; explore: () => void }) {
  return (
    <>
      <Intro explore={explore} />
      <Demand />
      <Panel name="gallery">
        <Gallery active={active} />
      </Panel>
      <Paper />
      <Services />
    </>
  )
}
