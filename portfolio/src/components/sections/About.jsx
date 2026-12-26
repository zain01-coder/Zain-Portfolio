import { about, hero, loader } from '../../content/content.js'
import Container from '../ui/Container.jsx'
import Heading from '../ui/Heading.jsx'
import Reveal from '../ui/Reveal.jsx'
import Lanyard from './Lanyard.jsx'
import Skills from './Skills.jsx'

// An ID badge hanging from the top edge of the section, beside the introduction.
export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="about">
      <div className="about-intro">
        <Container>
          <div className="about-grid">
            <Lanyard src="/hero/portrait.webp" alt={hero.characterAlt} print={loader.name} />

            <div>
              <Heading id="about-heading" size="text-5xl">
                {about.heading}
              </Heading>
              <Reveal delay={100} className="mt-4">
                <p className="text-xl leading-relaxed font-bold text-orange-deep">
                  {about.lead}
                </p>
              </Reveal>
              {about.bio.map((paragraph, index) => (
                <Reveal key={paragraph} delay={180 + index * 80} className="mt-5">
                  <p className="text-lg leading-[1.75] text-grey-on-light">{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </div>

      <Skills />
    </section>
  )
}
