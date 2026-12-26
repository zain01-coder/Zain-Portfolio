import { useEffect, useRef, useState } from 'react'
import { navbar } from '../../content/content.js'
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import Logo from '../ui/Logo.jsx'

// The link whose section is currently in the middle of the screen.
function useCurrentSection() {
  const [current, setCurrent] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting)
        if (entry) setCurrent(`#${entry.target.id}`)
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    document.querySelectorAll('main > section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return current
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const current = useCurrentSection()
  // The résumé takes over the button as soon as it has a file.
  const action = navbar.resume.href ? navbar.resume : navbar.cta

  useEffect(() => {
    if (!open) return

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  const close = () => setOpen(false)

  const links = navbar.links.map((link) => (
    <li key={link.href}>
      <a
        href={link.href}
        onClick={close}
        aria-current={current === link.href ? 'true' : undefined}
        className="nav-link"
      >
        {link.label}
      </a>
    </li>
  ))

  return (
    // No height of its own, so the hero's light runs behind the floating bar
    <header className="sticky top-0 z-20 h-0 text-offwhite">
      <Container className="pt-3 md:pt-5">
        <nav aria-label="Main" className="nav-bar">
          <div className="flex h-16 items-center justify-between pr-3 pl-5 md:grid md:grid-cols-[1fr_auto_1fr] md:pl-6">
            <a href="#hero" onClick={close} aria-label={navbar.logoLabel} className="nav-logo">
              <Logo />
            </a>

            <ul className="hidden items-center gap-9 md:flex">{links}</ul>

            <div className="hidden justify-self-end md:block">
              <Button href={action.href} size="sm">
                {action.label}
              </Button>
            </div>

            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="phone-menu"
              onClick={() => setOpen(!open)}
              className="nav-toggle md:hidden"
            >
              {open ? navbar.menuCloseLabel : navbar.menuOpenLabel}
              <span aria-hidden="true" />
            </button>
          </div>

          <div id="phone-menu" hidden={!open} className="nav-menu md:hidden">
            <ul className="mb-5 text-3xl font-extrabold tracking-tight">{links}</ul>
            <Button href={action.href}>{action.label}</Button>
          </div>
        </nav>
      </Container>
    </header>
  )
}
