import { useEffect, useRef, useState } from 'react'

// Becomes true once, when the element scrolls into view, and stays true.
// `inset` is how far up from the bottom of the screen it has to come first.
export default function useReveal(inset = '12%') {
  const ref = useRef(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Also true for anything already scrolled past, e.g. after a reload
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setRevealed(true)
          observer.disconnect()
        }
      },
      { rootMargin: `0px 0px -${inset} 0px` },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [inset])

  return [ref, revealed]
}
