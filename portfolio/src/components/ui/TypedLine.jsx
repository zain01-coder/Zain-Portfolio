import { useEffect, useState, useSyncExternalStore } from 'react'

const TYPE = 70 // ms per letter
const ERASE = 38
const HOLD = 2000 // how long a finished phrase stays
const GAP = 350 // the breath before the next phrase
const START = 900 // lets the headline arrive first

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      reducedMotion.addEventListener('change', onChange)
      return () => reducedMotion.removeEventListener('change', onChange)
    },
    () => reducedMotion.matches,
  )
}

function list(phrases) {
  const rest = phrases.slice(0, -1).join(', ')
  return `${rest ? `${rest} and ` : ''}${phrases.at(-1)}`
}

function Typing({ phrases, active }) {
  const [{ index, length, erasing }, setStep] = useState({ index: 0, length: 0, erasing: false })
  const [started, setStarted] = useState(false)
  const phrase = phrases[index]
  const finished = !erasing && length === phrase.length

  useEffect(() => {
    if (!active) return

    let delay = erasing ? ERASE : TYPE
    if (!started) delay = START
    else if (finished) delay = HOLD
    else if (!erasing && length === 0) delay = GAP

    const timer = setTimeout(() => {
      setStarted(true)
      if (finished) setStep({ index, length: length - 1, erasing: true })
      else if (!erasing) setStep({ index, length: length + 1, erasing })
      else if (length > 0) setStep({ index, length: length - 1, erasing })
      else setStep({ index: (index + 1) % phrases.length, length: 0, erasing: false })
    }, delay)

    return () => clearTimeout(timer)
  }, [active, started, index, length, erasing, finished, phrases])

  return (
    <span aria-hidden="true" className="typed">
      {/* Every phrase, invisible, so the space for the longest is always held */}
      {phrases.map((item) => (
        <span key={item} className="typed-space">
          {item}
        </span>
      ))}
      <span className="typed-text">
        {phrase.slice(0, length)}
        <span className="typed-cursor" data-resting={finished} />
      </span>
    </span>
  )
}

// "Backend developer|", typed, held, erased, then the next phrase. Screen
// readers get them all at once; with reduced motion they are simply stacked.
export default function TypedLine({ phrases, active = true }) {
  const still = useReducedMotion()

  return (
    <span className="typed-line">
      <span className="sr-only">{list(phrases)}</span>
      {still ? (
        phrases.map((phrase) => (
          <span key={phrase} aria-hidden="true" className="block">
            {phrase}
          </span>
        ))
      ) : (
        <Typing phrases={phrases} active={active} />
      )}
    </span>
  )
}
