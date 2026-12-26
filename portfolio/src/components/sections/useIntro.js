import { useEffect, useState } from 'react'

// sessionStorage belongs to one tab: it survives a reload, and a newly opened
// tab starts empty. So the loader shows once per tab.
const KEY = 'intro-seen'
const SHOW_FOR = 3300 // name and line, a pause, then the role and time to read it
const SHOW_STILL_FOR = 1200 // with animations off there is nothing to wait for
const FONT_AT_MOST = 1500 // then play with the fallback font
const WAIT_AT_MOST = 3500 // on a slow connection, stop waiting for the picture
// Together these match the 600ms .loader transition in index.css. The page
// starts just before the loader is off the screen, so there is no empty gap.
const LEAVE_FOR = 470
const OVERLAP_FOR = 130

function isFirstVisit() {
  try {
    return !sessionStorage.getItem(KEY)
  } catch {
    return false // storage is blocked: skip it rather than show it every time
  }
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function pageReady() {
  const pictures = [...document.querySelectorAll('#hero img')]
  return Promise.allSettled([
    document.fonts.ready,
    ...pictures.map((picture) => picture.decode()),
  ])
}

const frame = () => new Promise((resolve) => requestAnimationFrame(resolve))

const tabVisible = () =>
  new Promise((resolve) => {
    if (!document.hidden) return resolve()
    document.addEventListener('visibilitychange', function onChange() {
      if (document.hidden) return
      document.removeEventListener('visibilitychange', onChange)
      resolve()
    })
  })

// The name must never be caught half way: its reveal starts only once the font
// is here, the tab is being looked at and an empty screen has been painted.
async function readyToPlay() {
  const font = document.fonts.load('900 1em "Archivo Variable"').catch(() => {})
  await Promise.race([font, wait(FONT_AT_MOST)])
  await tabVisible()
  await frame()
  await frame()
}

async function shown() {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  await Promise.all([
    wait(still ? SHOW_STILL_FOR : SHOW_FOR),
    Promise.race([pageReady(), wait(WAIT_AT_MOST)]),
  ])
}

// Each phase: what it waits for, and what comes after it
const steps = {
  empty: [readyToPlay, 'playing'],
  playing: [shown, 'leaving'],
  leaving: [() => wait(LEAVE_FOR), 'starting'],
  starting: [() => wait(OVERLAP_FOR), 'done'],
}

// 'empty' → 'playing' → 'leaving' → 'starting' → 'done'
export default function useIntro() {
  const [phase, setPhase] = useState(() => (isFirstVisit() ? 'empty' : 'done'))

  useEffect(() => {
    if (phase === 'done') return

    let cancelled = false
    const [finished, next] = steps[phase]

    try {
      sessionStorage.setItem(KEY, 'yes')
    } catch {
      // Nothing to remember it with
    }
    document.documentElement.style.overflow = 'hidden'
    finished().then(() => {
      if (!cancelled) setPhase(next)
    })

    return () => {
      cancelled = true
      document.documentElement.style.overflow = ''
    }
  }, [phase])

  return phase
}
