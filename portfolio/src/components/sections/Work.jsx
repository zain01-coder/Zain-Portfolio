import { work } from '../../content/content.js'
import Container from '../ui/Container.jsx'
import Heading from '../ui/Heading.jsx'
import Icon from '../ui/Icon.jsx'
import Reveal from '../ui/Reveal.jsx'
import useScrollSteps from './useScrollSteps.js'
import WorkLaptop from './WorkLaptop.jsx'

const twoDigits = (number) => String(number).padStart(2, '0')

// Projects that still have a [placeholder] title are left out everywhere
const projects = work.projects.filter(({ title }) => title && !title.startsWith('['))

function Project({ project, number, open, onOpen }) {
  const panelId = `${project.id}-details`
  const links = [
    { label: work.liveLabel, href: project.live },
    { label: work.githubLabel, href: project.github },
  ].filter((link) => link.href)

  return (
    <div className="project" data-open={open}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onOpen}
          className="project-title"
        >
          <span aria-hidden="true" className="project-number">
            {twoDigits(number)}
          </span>
          {project.title}
        </button>
      </h3>

      <div id={panelId} inert={!open} className="project-panel">
        <div className="project-details">
          <p className="leading-relaxed text-grey-on-dark lg:text-lg">{project.description}</p>
          {project.result && <p className="mt-2 text-sm text-offwhite">{project.result}</p>}
          {project.type && (
            <p className="mt-3 text-grey-on-dark">
              {work.typeLabel} <span className="text-offwhite">{project.type}</span>
            </p>
          )}
          {project.tech.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((name) => (
                <li key={name} className="project-tech">
                  {name}
                </li>
              ))}
            </ul>
          )}
          {links.length > 0 && (
            <div className="flex flex-wrap gap-x-7">
              {links.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${label}, ${project.title} (opens in a new tab)`}
                  className="project-link"
                >
                  {label}
                  <Icon name="arrow" className="button-arrow" />
                </a>
              ))}
            </div>
          )}
          {project.live && project.liveNote && (
            <p className="mt-3 text-sm text-grey-on-dark">{project.liveNote}</p>
          )}
        </div>
      </div>
    </div>
  )
}

// A list of projects with one always open, and a laptop showing that project.
// Both stay in place while scrolling moves through the projects.
export default function Work() {
  const { trackRef, pinRef, active, goTo } = useScrollSteps(projects.length)
  // A single project has nothing to scroll through
  const steps = projects.length > 1 ? projects.length : 0

  return (
    <section id="work" aria-labelledby="work-heading" className="work">
      <div ref={trackRef} className="work-track" style={{ '--count': steps }}>
        <div ref={pinRef} className="work-pin">
          <Container>
            {/* On desktop it follows the screen height, like the laptop below it */}
            <Heading
              id="work-heading"
              size="text-5xl md:text-7xl lg:text-[clamp(2.75rem,9svh,4.5rem)]"
            >
              {work.heading}
            </Heading>

            <div className="work-grid">
              <div className="work-list">
                {projects.map((project, index) => (
                  <Reveal key={project.id} delay={index * 80} className="work-item">
                    <Project
                      project={project}
                      number={index + 1}
                      open={index === active}
                      onOpen={() => goTo(index)}
                    />
                  </Reveal>
                ))}
              </div>

              <div className="work-stage">
                <WorkLaptop projects={projects} active={active} />

                <div className="work-pager">
                  <p className="tabular-nums">
                    {twoDigits(active + 1)} / {twoDigits(projects.length)}
                  </p>
                  <div className="flex">
                    {projects.map((project, index) => (
                      <button
                        key={project.id}
                        type="button"
                        aria-label={`Show ${project.title}`}
                        aria-current={index === active ? 'true' : undefined}
                        onClick={() => goTo(index)}
                        className="work-bar"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </div>
    </section>
  )
}
