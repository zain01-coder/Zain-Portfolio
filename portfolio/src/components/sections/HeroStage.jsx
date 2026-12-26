import { useState } from 'react'

// A monitor on two feet with the character on its screen. Hero.jsx sets
// --look-x (-1 to 1) to shift him slightly inside it.
export default function HeroStage({ name, alt }) {
  // The character only steps up once the picture is there to show
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="monitor">
      <div className="monitor-case">
        <div aria-hidden="true" className="monitor-bar">
          {name}
        </div>
        <div className="monitor-screen" data-loaded={loaded}>
          <img
            src="/hero/portrait.webp"
            alt={alt}
            width="1400"
            height="1040"
            fetchPriority="high"
            onLoad={() => setLoaded(true)}
          />
        </div>
      </div>
      <div aria-hidden="true" className="monitor-feet">
        <span />
        <span />
      </div>
    </div>
  )
}
