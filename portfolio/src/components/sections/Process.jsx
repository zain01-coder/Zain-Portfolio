import { process } from '../../content/content.js'
import Section from '../ui/Section.jsx'
import useReveal from '../ui/useReveal.js'

function Step({ index, title, text, outcome }) {
  const [ref, revealed] = useReveal('20%')
  const number = index + 1
  const countdown = Array.from({ length: number + 1 }, (_, i) => number - i)

  return (
    <li ref={ref} data-revealed={revealed} style={{ '--index': index }} className="step">
      <span aria-hidden="true" className="step-along" />
      <span aria-hidden="true" className="step-down" />
      <span aria-hidden="true" className="step-square" />

      <div aria-hidden="true" className="step-number">
        <span>0</span>
        <span className="step-digit" style={{ '--count': number }}>
          {countdown.map((digit) => (
            <span key={digit}>{digit}</span>
          ))}
        </span>
      </div>

      <h3 className="step-title mask">
        <span className="mask-line">{title}</span>
      </h3>
      <p className="step-text">{text}</p>
      <p className="step-text">
        <strong>{process.outcomeLabel}</strong> {outcome}
      </p>
    </li>
  )
}

// A staircase of steps joined by one line that draws itself from first to last.
export default function Process() {
  const [ref, revealed] = useReveal('30%')

  return (
    <Section
      id="process"
      tone="dark"
      heading={process.heading}
      className=""
    >
      <ol ref={ref} data-revealed={revealed} className="steps">
        {process.steps.map((step, index) => (
          <Step key={step.title} index={index} {...step} />
        ))}
      </ol>
    </Section>
  )
}
