import { ArrowUpRight } from 'lucide-react'
import { site } from '../../shared/links'
import { projects } from './content'

export function Preview({ index }: { index: number }) {
  if (index === 2)
    return (
      <div className="otaku" aria-hidden="true">
        <span>✦ &nbsp; WELCOME TO</span>
        <b>
          OTAKU
          <br />
          KULTURE
        </b>
        <small>MADE FOR FANS / SOUTH AFRICA</small>
      </div>
    )
  return <img src={`/media/project${index}.jpg`} alt="" decoding="async" />
}

export function Gallery({ active }: { active: number }) {
  const project = projects[active]
  return (
    <>
      <div className="carousel">
        {projects.map((p, i) => (
          <a
            key={p.name}
            href={p.link}
            data-slide={i}
            aria-label={'Visit ' + p.name}
            tabIndex={i === active ? 0 : -1}
          >
            <Preview index={i} />
          </a>
        ))}
      </div>
      <div className="project-detail scrim">
        <a href={site + '/work'} className="kicker">
          Selected work <ArrowUpRight size={14} />
        </a>
        <div key={active}>
          <div className="project-goal">
            <strong>{project.goal}</strong>
            <span className="kicker">{project.type}</span>
          </div>
          <h2>
            <a href={project.link}>{project.name}</a>
          </h2>
          <p>{project.summary}</p>
          <ul>
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
