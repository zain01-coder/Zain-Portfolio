import { about } from '../../content/content.js'
import Container from '../ui/Container.jsx'
import Heading from '../ui/Heading.jsx'
import Reveal from '../ui/Reveal.jsx'

function Row({ copy = false }) {
  return (
    <ul className="skills-row" aria-hidden={copy || undefined}>
      {about.skills.map((skill) => (
        <li key={skill.name} className="skill">
          <img src={`/skills/${skill.logo}.svg`} alt="" width="56" height="56" />
          {skill.name}
        </li>
      ))}
    </ul>
  )
}

// A line of logos that runs from right to left across the whole screen.
export default function Skills() {
  return (
    <div className="skills">
      <Container>
        <Heading as="h3" id="skills-heading" size="text-4xl md:text-5xl">
          {about.skillsHeading}
        </Heading>
      </Container>

      <Reveal delay={100}>
        {/* Focusable so that it can be paused with a keyboard or a tap */}
        <div role="group" aria-labelledby="skills-heading" tabIndex={0} className="skills-line">
          <Row />
          <Row copy />
        </div>
      </Reveal>
    </div>
  )
}
