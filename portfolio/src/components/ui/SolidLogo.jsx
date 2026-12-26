import { useId } from 'react'
import { accents, firstName, lastName, letters } from './logoPaths.js'

// How far the block reaches back, down and to the right, in logo units
const EDGE = [8, 16, 24]
const SIDE = [32, 40, 48, 56, 64, 72, 80]

// The logo as a solid block seen from the front, with the name on one line:
// a bright face, a thin edge in the other colour, then a dark side. Each is
// the same shape drawn again a little further back.
export default function SolidLogo() {
  const id = useId()

  const layer = (part, offset) => (
    <g key={offset} className={`solid-${part}`} transform={`translate(${offset * 0.75} ${offset})`}>
      <use href={`#${id}-light`} className="solid-light" />
      <use href={`#${id}-accent`} className="solid-accent" />
    </g>
  )

  return (
    <svg viewBox="0 0 7220 1070" aria-hidden="true" className="solid-logo">
      <defs>
        <g id={`${id}-light`}>
          <path d={letters} />
          <g transform="translate(1500 974) skewX(-14) scale(1.65)">
            <path d={firstName} transform="translate(-1537 -430)" className="solid-name" />
          </g>
        </g>
        <g id={`${id}-accent`}>
          <path d={accents} />
          <g transform="translate(1500 974) skewX(-14) scale(1.65)">
            <path d={lastName} transform="translate(-450 -843)" className="solid-name" />
          </g>
        </g>
      </defs>
      {SIDE.toReversed().map((offset) => layer('side', offset))}
      {EDGE.toReversed().map((offset) => layer('edge', offset))}
      {layer('face', 0)}
    </svg>
  )
}
