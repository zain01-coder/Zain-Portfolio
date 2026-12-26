import { useRef } from 'react'
import { contact, hero, navbar } from '../../content/content.js'
import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'
import Container from '../ui/Container.jsx'
import TypedLine from '../ui/TypedLine.jsx'
import HeroStage from './HeroStage.jsx'

// Links with no address yet show while developing, so the design can be seen,
// but never on the published site.
const isShown = (link) => link.href || import.meta.env.DEV

// `ready` turns true as the loader clears the screen.
export default function Hero({ ready }) {
  const sectionRef = useRef(null)
  const actions = [...hero.actions, { ...hero.resume, href: navbar.resume.href }].filter(isShown)
  const profiles = contact.links.filter(isShown)

  // -1 at the left edge, 1 at the right: he shifts slightly inside the screen
  function look(x) {
    sectionRef.current.style.setProperty('--look-x', x.toFixed(3))
  }

  function onPointerMove(event) {
    if (event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    look(((event.clientX - box.left) / box.width) * 2 - 1)
  }

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      onPointerMove={onPointerMove}
      onPointerLeave={() => look(0)}
      className="hero flex min-h-svh overflow-hidden"
    >
      <Container className="hero-grid pt-24 pb-16 lg:pt-32 lg:pb-12">
        <div>
          <h1 id="hero-heading" className="hero-headline">
            <span className="mask block">
              <span className="mask-line">{hero.greeting}</span>
            </span>{' '}
            <TypedLine phrases={hero.roles} active={ready} />
          </h1>

          <div className="hero-body">
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-grey-on-dark">
              {hero.intro}
            </p>
            <div className="hero-actions mt-9 flex flex-wrap gap-3">
              {actions.map(({ label, ...action }) => (
                <Button key={label} {...action} href={action.href || undefined}>
                  {label}
                </Button>
              ))}
            </div>
            {profiles.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-3">
                {profiles.map((link) => (
                  <li key={link.label}>
                    <a href={link.href || undefined} aria-label={link.label} className="social">
                      <Icon name={link.icon} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <HeroStage name={navbar.name} alt={hero.characterAlt} />
      </Container>
    </section>
  )
}
