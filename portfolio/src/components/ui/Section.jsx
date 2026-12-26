import Container from './Container.jsx'
import Heading from './Heading.jsx'

const tones = {
  dark: 'bg-black text-offwhite',
  light: 'bg-offwhite text-black',
}

// Full-width section: background, spacing and a heading.
export default function Section({
  as: Tag = 'section',
  id,
  tone,
  heading,
  headingAs,
  className = 'min-h-svh',
  children,
}) {
  const headingId = `${id}-heading`

  return (
    <Tag
      id={id}
      aria-labelledby={headingId}
      className={`py-20 md:py-32 ${tones[tone]} ${className}`}
    >
      <Container>
        <Heading as={headingAs} id={headingId}>
          {heading}
        </Heading>
        {children}
      </Container>
    </Tag>
  )
}
