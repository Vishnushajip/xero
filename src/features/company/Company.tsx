import { Action } from '../../shared/ui/Action'
import { site, whatsapp, packages, cognexa } from '../../shared/links'
import { collections, stats, type Collection } from './content'
import './company.css'

function Heading({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return (
    <>
      <p className="kicker">{label}</p>
      <h2>{title}</h2>
      {intro && <p className="summary">{intro}</p>}
    </>
  )
}

function Founders() {
  return (
    <section>
      <Heading label="Who you’re working with" title="Founder-led, with open-book reporting" />
      <dl className="stats">
        {stats.map(([value, label]) => (
          <div key={value}>
            <dt>{value}</dt>
            <dd>{label}</dd>
          </div>
        ))}
      </dl>
      <ul className="badges">
        {['Month-to-month', 'No lock-in contracts', 'Founder-led'].map((label) => (
          <li key={label}>{label}</li>
        ))}
      </ul>
      <div className="team">
        <figure>
          <img
            loading="lazy"
            src="/media/founders.svg"
            alt="Illustration of Position Xero’s two co-founders"
            width="320"
            height="580"
          />
          <figcaption>Ronnie James Botes &amp; Keegan Shane Haumann, co-founders</figcaption>
        </figure>
        <div>
          <p>
            Ronnie James Botes and Keegan Shane Haumann founded Position Xero in Centurion. They
            worked together at an international lead generation company before setting up the
            agency. Ronnie focused on websites and search, while Keegan built full-stack
            applications.
          </p>
          <p>
            That experience shapes how we work today. You speak to the people doing the work and a
            founder follows your account. You can see what each enquiry cost, how the budget was
            used and what’s planned for the next month.
          </p>
          <p>
            We also run <a href={cognexa}>Cognexa</a>, where we build AI systems for businesses. We
            apply that experience to the way your website answers questions on Google, ChatGPT and
            Perplexity.
          </p>
          <aside>
            Check our own site with a tool like <a href="https://www.seoptimer.com/">SEOptimer</a>.
            Look at technical performance and the links from other sites separately. A young domain
            takes time to build links, even when the pages themselves are well optimised. We’ll
            share both sides of that picture with you.
          </aside>
          <p>
            See what we’ll do during <a href={site + '/how-we-work'}>your first 90 days</a>.
          </p>
          <div className="actions">
            <Action variant="outline" href={site + '/about'}>
              Our Full Story →
            </Action>
            <Action href={site + '/contact'}>Work With Us →</Action>
          </div>
        </div>
      </div>
    </section>
  )
}

function CardSection({ group }: { group: Collection }) {
  const isBlog = Boolean(group.items[0].image)
  return (
    <section>
      <Heading label={group.eyebrow} title={group.heading} intro={group.intro} />
      <div className={'cards' + (group.items.length === 4 ? ' four' : '')}>
        {group.items.map((item, i) => {
          const content = (
            <>
              {item.image && (
                <img src={item.image} alt="" width="800" height="420" loading="lazy" />
              )}
              {group.numbered && <span className="number">0{i + 1}</span>}
              {item.category && <small>{item.category}</small>}
              <h3>{item.title}</h3>
              {item.text && <p>{item.text}</p>}
              {item.note && (
                <small>
                  {item.note}
                  {item.path && ' →'}
                </small>
              )}
            </>
          )
          return item.path ? (
            <a key={item.title} href={site + item.path}>
              {content}
            </a>
          ) : (
            <article key={item.title}>{content}</article>
          )
        })}
      </div>
      {group.actions && (
        <div className="actions">
          <Action variant="outline" href={packages}>
            See the packages →
          </Action>
          <Action href={whatsapp}>WhatsApp us →</Action>
        </div>
      )}
      {isBlog && (
        <div className="actions">
          <Action variant="outline" href={site + '/blog/'}>
            Read the blog →
          </Action>
        </div>
      )}
    </section>
  )
}

export function Company() {
  return (
    <div className="company" id="company">
      <Founders />
      {collections.map((group) => (
        <CardSection key={group.heading} group={group} />
      ))}
    </div>
  )
}
