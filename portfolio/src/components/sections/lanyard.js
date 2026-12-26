// The physics of the lanyard: a chain of points held together by distances.
// The strap is soft and only ever pulls; the hook and the card are stiff.
// Everything is measured in pixels from the middle of the section's top edge.
const GRAVITY = 5000 // px/s², which gives the swing a real badge's rhythm
const DRAG = 2.6 // how quickly the air calms it down
const STEP = 1 / 240 // seconds
const TIGHTEN = 16 // passes over the chain per step
const TOP_SPEED = 3200 // px/s
const SEGMENTS = 9
const TOP = -12 // the strap is fixed just out of sight

export const HOOK = 44 // length of the metal hook

// `slotY` is the slot's place at rest, `cardHeight` how far the card hangs below
export function createLanyard({ slotY, cardHeight }) {
  const strap = slotY - HOOK - TOP
  const arm = cardHeight * 0.55 // from the slot to the card's centre of weight
  const lengths = [...Array(SEGMENTS).fill(strap / SEGMENTS), HOOK, arm]
  const crimp = SEGMENTS
  const slot = SEGMENTS + 1
  const weight = SEGMENTS + 2

  let y = TOP
  const points = [0, ...lengths].map((length, i) => {
    y += length
    return { x: 0, y, px: 0, py: y, restY: y, give: [slot, weight].includes(i) ? 0.35 : 1 }
  })
  points[0].give = 0

  let held = null // where the weight is being pulled to
  let twist = 0 // degrees the card has turned to the side
  let twistSpeed = 0
  let calm = 0 // seconds without visible movement

  // Pulls a point back if it is further from the top than the lanyard is long
  function reach(point, longest) {
    const dx = point.x - points[0].x
    const dy = point.y - points[0].y
    const distance = Math.hypot(dx, dy)
    if (distance <= longest) return
    point.x = points[0].x + (dx / distance) * longest
    point.y = points[0].y + (dy / distance) * longest
  }

  function step() {
    const keep = Math.exp(-DRAG * STEP)
    const furthest = TOP_SPEED * STEP

    for (const point of points.slice(1)) {
      let dx = (point.x - point.px) * keep
      let dy = (point.y - point.py) * keep
      const speed = Math.hypot(dx, dy)
      if (speed > furthest) {
        dx *= furthest / speed
        dy *= furthest / speed
      }
      point.px = point.x
      point.py = point.y
      point.x += dx
      point.y += dy + GRAVITY * STEP * STEP
    }

    if (held) {
      // Follows the hand with a little weight, rather than sticking to it
      const point = points[weight]
      point.x = point.px + (held.x - point.px) * 0.12
      point.y = point.py + (held.y - point.py) * 0.12
      reach(point, strap + HOOK + arm)
    }

    for (let pass = 0; pass < TIGHTEN; pass++) {
      for (let i = 0; i < lengths.length; i++) {
        const a = points[i]
        const b = points[i + 1]
        const dx = b.x - a.x
        const dy = b.y - a.y
        const distance = Math.hypot(dx, dy) || 0.001
        if (i < SEGMENTS && distance < lengths[i]) continue // slack
        const giveB = held && i + 1 === weight ? 0 : b.give
        const share = (distance - lengths[i]) / distance / (a.give + giveB)
        a.x += dx * share * a.give
        a.y += dy * share * a.give
        b.x -= dx * share * giveB
        b.y -= dy * share * giveB
      }
    }
    reach(points[crimp], strap)
    reach(points[slot], strap + HOOK)

    // Moving sideways turns the flat card a little, and it turns back
    const sideways = (points[weight].x - points[weight].px) / STEP
    const aim = Math.max(-18, Math.min(18, sideways * 0.014))
    twistSpeed += ((aim - twist) * 90 - twistSpeed * 9) * STEP
    twist += twistSpeed * STEP

    const moving = points.some(
      (point) =>
        Math.abs(point.x) > 0.25 ||
        Math.abs(point.y - point.restY) > 1.5 ||
        Math.abs(point.x - point.px) > 0.006,
    )
    calm = held || moving || Math.abs(twist) > 0.15 ? 0 : calm + STEP
  }

  function rest() {
    for (const point of points) {
      point.x = point.px = 0
      point.y = point.py = point.restY
    }
    twist = twistSpeed = 0
  }

  let spare = 0

  return {
    rest,

    // Gathered up out of sight, a little to one side so that it lands swinging
    lift() {
      const top = -cardHeight - 60
      points.slice(1).forEach((point, i) => {
        const along = Math.min(1, (i + 1) / slot)
        point.x = point.px = 50 * along
        point.y = point.py = TOP + (top - TOP) * along
      })
      points[weight].x = points[weight].px = 50 + arm * 0.35
      points[weight].y = points[weight].py = top + arm * 0.94
      calm = 0
    },

    // Moves time on. False once everything hangs still.
    advance(seconds) {
      spare += Math.min(seconds, 0.05) // after a pause, carry on instead of jumping
      while (spare >= STEP) {
        step()
        spare -= STEP
      }
      if (calm < 0.3) return true
      calm = 0
      rest()
      return false
    },

    // Someone brushes past
    push(speed) {
      points[weight].px -= speed * STEP
    },

    weight: () => ({ x: points[weight].x, y: points[weight].y }),
    hold(point) {
      held = point
    },

    pose() {
      const lean = (a, b) => -Math.atan2(b.x - a.x, b.y - a.y) * (180 / Math.PI)
      return {
        strap: points.slice(0, crimp + 1),
        crimp: points[crimp],
        hookLean: lean(points[crimp], points[slot]),
        slot: { x: points[slot].x, y: points[slot].y - points[slot].restY },
        cardLean: lean(points[slot], points[weight]),
        twist,
      }
    },
  }
}
