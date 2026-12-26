import { contact, footer, navbar } from '../../content/content.js'
import Container from '../ui/Container.jsx'
import Reveal from '../ui/Reveal.jsx'
import SolidLogo from '../ui/SolidLogo.jsx'

function Column({ id, title, links }) {
  return (
    <nav aria-labelledby={id}>
      <h2 id={id} className="footer-title">
        {title}
      </h2>
      <ul>
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href || undefined} className="nav-link">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Footer() {
  // As in the contact section: what has no address yet only shows while developing
  const contactLinks = contact.links.filter((link) => link.href || import.meta.env.DEV)
  if (contact.email) {
    contactLinks.unshift({ label: contact.email, href: `mailto:${contact.email}` })
  }

  return (
    <footer id="footer" className="footer">
      <Container>
        <Reveal className="footer-top">
          <div>
            <a href="#hero" aria-label={navbar.logoLabel} className="footer-logo">
              <SolidLogo />
            </a>
            <p className="footer-tagline">{footer.tagline}</p>
          </div>

          <div className="footer-columns">
            <Column id="footer-pages" title={footer.pages} links={navbar.links} />
            {contactLinks.length > 0 && (
              <Column id="footer-contact" title={footer.contact} links={contactLinks} />
            )}
          </div>
        </Reveal>

        <div className="footer-end">
          <p>
            © {new Date().getFullYear()} {footer.copyright}
          </p>
          <a href="#hero" className="nav-link">
            {footer.top}
          </a>
        </div>
      </Container>
    </footer>
  )
}
