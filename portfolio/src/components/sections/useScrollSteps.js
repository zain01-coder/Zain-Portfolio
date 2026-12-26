import { useEffect, useRef, useState } from 'react'

const NAV = 112 // clear of the floating navbar
const NAV_MIN = 96 // the closest the heading may come to it
const GAP = 24 // least space under the pinned content

// Pins `pinRef` inside the taller `trackRef` and turns the scrolling in between
// into a step from 0 to count - 1. The page itself scrolls as usual.
// If the whole list is too tall for the screen, only the open project is listed
// (data-solo on the track). If even that is too tall, nothing is pinned
// (data-flow) and the steps are only chosen by hand. The heading is never hidden.
export default function useScrollSteps(count) {
  const trackRef = useRef(null)
  const pinRef = useRef(null)
  const [active, setActive] = useState(0)

  // Where the pin rests, and how far the page scrolls while it is held there
  function measure() {
    const track = trackRef.current
    const top = parseFloat(getComputedStyle(pinRef.current).top)
    return {
      start: track.getBoundingClientRect().top + window.scrollY - top,
      travel: track.offsetHeight - pinRef.current.offsetHeight,
    }
  }

  useEffect(() => {
    const track = trackRef.current
    const pin = pinRef.current

    function update() {
      if (track.dataset.flow === 'true') return
      const { start, travel } = measure()
      // `travel` is 0 when there is only one step
      const step = travel > 0 ? Math.floor(((window.scrollY - start) / travel) * count) : 0
      setActive(Math.min(count - 1, Math.max(0, step)))
    }

    // The height with the tallest project open, found by opening each in turn
    // without transitions. Nothing is painted in between.
    function tallest() {
      const items = [...pin.querySelectorAll('[data-open]')]
      const before = items.map((item) => item.dataset.open)
      pin.dataset.measuring = 'true'
      const heights = items.map((_, open) => {
        items.forEach((item, index) => (item.dataset.open = String(index === open)))
        return pin.offsetHeight
      })
      items.forEach((item, index) => (item.dataset.open = before[index]))
      void pin.offsetHeight // settles the restored state before transitions return
      delete pin.dataset.measuring
      return Math.max(0, ...heights)
    }

    function place() {
      // Unlike innerHeight, clientHeight ignores a phone's address bar sliding away
      const room = document.documentElement.clientHeight - GAP
      track.dataset.flow = 'false' // measured as if pinned
      track.dataset.solo = 'false'
      let top = Math.min(NAV, room - tallest())
      if (top < NAV_MIN) {
        track.dataset.solo = 'true'
        top = Math.min(NAV, room - tallest())
      }
      if (top < NAV_MIN) {
        track.dataset.solo = 'false'
        track.dataset.flow = 'true'
      }
      pin.style.top = `${Math.max(top, NAV_MIN)}px`
      update()
    }

    place()
    // Heights measured before the font arrived no longer count
    document.fonts.ready.then(() => {
      if (pin.isConnected) place()
    })
    window.addEventListener('resize', place)
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      window.removeEventListener('resize', place)
      window.removeEventListener('scroll', update)
    }
  }, [count])

  // Scrolls to the middle of a step, so choosing and scrolling always agree
  function goTo(index) {
    if (trackRef.current.dataset.flow === 'true') {
      setActive(index)
      return
    }
    const { start, travel } = measure()
    window.scrollTo({ top: start + ((index + 0.5) / count) * travel })
  }

  return { trackRef, pinRef, active, goTo }
}
