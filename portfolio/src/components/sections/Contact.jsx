import { useEffect, useState } from 'react'
import { contact } from '../../content/content.js'
import Container from '../ui/Container.jsx'
import Heading from '../ui/Heading.jsx'
import Icon from '../ui/Icon.jsx'
import Reveal from '../ui/Reveal.jsx'
import ContactForm from './ContactForm.jsx'

function CopyButton({ text }) {
  const [label, setLabel] = useState(contact.copy)

  useEffect(() => {
    if (label === contact.copy) return
    const timer = setTimeout(() => setLabel(contact.copy), 2500)
    return () => clearTimeout(timer)
  }, [label])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setLabel(contact.copied)
    } catch {
      setLabel(contact.copyFailed)
    }
  }

  return (
    <button type="button" onClick={copy} className="button button-sm contact-copy">
      <span aria-live="polite">{label}</span>
    </button>
  )
}

export default function Contact() {
  const { email } = contact
  // As in the hero: what is not set up yet only shows while developing
  const showForm = contact.formKey || email || import.meta.env.DEV
  const profiles = contact.links.filter((link) => link.href || import.meta.env.DEV)

  return (
    <section id="contact" aria-labelledby="contact-heading" className="contact">
      <Container>
        <Heading id="contact-heading" size="contact-headline">
          {contact.heading}
        </Heading>
      </Container>

      <div className="contact-band">
        <Container className="contact-grid">
          <Reveal className="contact-details">
            <p className="contact-message">{contact.message}</p>

            {email && (
              <div className="contact-address">
                <a href={`mailto:${email}`} className="contact-email">
                  {email}
                </a>
                <CopyButton text={email} />
              </div>
            )}

            <div className="contact-sender">
              <p className="font-semibold">{contact.signature}</p>
              {profiles.length > 0 && (
                <ul className="flex flex-wrap gap-3">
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
          </Reveal>

          {showForm && (
            <Reveal delay={150} className="contact-letter">
              <ContactForm />
            </Reveal>
          )}
        </Container>
      </div>
    </section>
  )
}
