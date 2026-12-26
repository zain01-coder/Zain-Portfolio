import { useEffect, useId, useLayoutEffect, useRef } from 'react'
import useReveal from '../ui/useReveal.js'
import { createLanyard } from './lanyard.js'

const SPREAD = 24 // how far apart the two sides of the strap start

// A smooth line through the middle of the points, `spread` to one side at the
// top and meeting the other side at the clamp.
function strapPath(points, spread) {
  const last = points.length - 1
  const spots = points.map(({ x, y }, i) => [x + spread * (1 - i / last), y])
  const at = ([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`
  const middle = (a, b) => at([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2])
  const curves = spots.slice(1, -1).map((spot, i) => `Q${at(spot)} ${middle(spot, spots[i + 2])}`)
  return `M${at(spots[0])}${curves.join('')}L${at(spots[last])}`
}

// An ID badge on a strap. It drops in once, can be picked up and thrown, and
// sways when the mouse brushes past. `print` is the name woven into the strap.
export default function Lanyard({ src, alt, print }) {
  const id = useId()
  // Waits until there is room to see the badge fall
  const [hookRef, dropped] = useReveal('35%')
  const cardRef = useRef(null)
  const leftRef = useRef(null)
  const rightRef = useRef(null)
  const metalRef = useRef(null)
  const controls = useRef(null)
  const droppedRef = useRef(false)

  useLayoutEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const card = cardRef.current
    let lanyard
    let size = ''
    let frame = 0
    let before = 0

    function draw() {
      const { strap, crimp, hookLean, slot, cardLean, twist } = lanyard.pose()
      leftRef.current.setAttribute('d', strapPath(strap, -SPREAD))
      rightRef.current.setAttribute('d', strapPath(strap, SPREAD))
      metalRef.current.setAttribute(
        'transform',
        `translate(${crimp.x.toFixed(2)} ${crimp.y.toFixed(2)}) rotate(${hookLean.toFixed(2)})`,
      )
      card.style.transform = `translate(${slot.x.toFixed(2)}px, ${slot.y.toFixed(2)}px) perspective(900px) rotate(${cardLean.toFixed(2)}deg) rotateY(${twist.toFixed(2)}deg)`
    }

    function tick(now) {
      const moving = lanyard.advance((now - before) / 1000)
      before = now
      draw()
      frame = moving ? requestAnimationFrame(tick) : 0
    }

    function wake() {
      if (frame || still.matches) return
      before = performance.now()
      frame = requestAnimationFrame(tick)
    }

    // Built from the card's real size, and again whenever that changes
    function build() {
      const next = `${card.offsetWidth} ${card.offsetHeight} ${hookRef.current.offsetTop}`
      if (next === size) return
      size = next
      const slotAt = parseFloat(getComputedStyle(card).getPropertyValue('--slot')) * 16
      const strap = parseFloat(getComputedStyle(hookRef.current).marginTop)
      lanyard = createLanyard({ slotY: strap + slotAt, cardHeight: card.offsetHeight })
      if (!droppedRef.current && !still.matches) lanyard.lift()
      draw()
    }

    build()
    const observer = new ResizeObserver(build)
    observer.observe(card)

    controls.current = {
      wake,
      lanyard: () => lanyard,
      canMove: () => droppedRef.current && !still.matches,
    }
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [hookRef])

  useEffect(() => {
    if (!dropped) return
    droppedRef.current = true
    controls.current.wake()
  }, [dropped])

  const grip = useRef(null)

  function onPointerDown(event) {
    const { lanyard, wake, canMove } = controls.current
    if (event.button !== 0 || !canMove()) return
    const { x, y } = lanyard().weight()
    grip.current = { x: x - event.clientX, y: y - event.clientY }
    event.currentTarget.setPointerCapture(event.pointerId)
    event.currentTarget.dataset.held = true
    lanyard().hold({ x, y })
    wake()
  }

  function onPointerMove(event) {
    if (!grip.current) return
    controls.current
      .lanyard()
      .hold({ x: event.clientX + grip.current.x, y: event.clientY + grip.current.y })
  }

  function onRelease(event) {
    if (!grip.current) return
    grip.current = null
    delete event.currentTarget.dataset.held
    controls.current.lanyard().hold(null)
  }

  function onPointerEnter(event) {
    const { lanyard, wake, canMove } = controls.current
    if (event.pointerType !== 'mouse' || grip.current || !canMove()) return
    const box = event.currentTarget.getBoundingClientRect()
    // Away from the side the mouse came in on
    lanyard().push(event.clientX < box.left + box.width / 2 ? 260 : -260)
    wake()
  }

  return (
    <div ref={hookRef} className="badge-hook">
      <div
        ref={cardRef}
        className="badge"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onRelease}
        onPointerCancel={onRelease}
        onLostPointerCapture={onRelease}
        onPointerEnter={onPointerEnter}
      >
        <div className="badge-photo">
          <img src={src} alt={alt} decoding="async" draggable="false" />
        </div>
      </div>

      <svg aria-hidden="true" className="lanyard">
        <defs>
          <path ref={leftRef} id={`${id}-left`} />
          <path ref={rightRef} id={`${id}-right`} />
        </defs>
        {/* Each side: the webbing, a line of stitching, the webbing again */}
        {['left', 'right'].map((side) => (
          <g key={side} className={`strap strap-${side}`}>
            <use href={`#${id}-${side}`} strokeWidth="17" />
            <use href={`#${id}-${side}`} strokeWidth="13" className="strap-stitch" />
            <use href={`#${id}-${side}`} strokeWidth="11.5" />
          </g>
        ))}
        <text className="strap-print" dy="0.36em">
          <textPath href={`#${id}-right`} startOffset="38%" textAnchor="middle">
            {print}
          </textPath>
        </text>

        {/* From the clamp on the strap down to the slot, 44 long */}
        <g ref={metalRef}>
          <path d="M0 17C-8.500 19-8.500 41 0 44C8 41 8.500 27 5 21" className="metal-hook" />
          <path d="M5 21 0.500 17.500" className="metal-gate" />
          <rect x="-3" y="0" width="6" height="9" className="metal-dark" />
          <rect x="-5.500" y="8" width="11" height="9" rx="2.500" className="metal" />
          <rect x="-11.500" y="-18" width="23" height="19" rx="2" className="metal" />
          <path d="M-11.500-12.500h23M-11.500-4.500h23" className="metal-crease" />
        </g>
      </svg>
    </div>
  )
}
