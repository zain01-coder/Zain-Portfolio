import { loader } from '../../content/content.js'
import Container from '../ui/Container.jsx'
import Logo from '../ui/Logo.jsx'

// The opening screen. useIntro.js decides when it shows and when it leaves.
export default function Loader({ phase }) {
  return (
    <div role="status" className="loader" data-phase={phase}>
      <Container>
        <p className="mask loader-name">
          <span className="sr-only">{loader.name}</span>
          <span className="mask-line">
            <Logo />
          </span>
        </p>
        <div className="loader-line" />
        <p className="mask loader-role">
          <span className="mask-line">{loader.role}</span>
        </p>
      </Container>
    </div>
  )
}
