import useReveal from './useReveal.js'

// Wrap anything that should rise into place as it scrolls into view.
// Use `delay` (in ms) to stagger neighbours.
export default function Reveal({ delay = 0, className = '', children }) {
  const [ref, revealed] = useReveal()

  return (
    <div
      ref={ref}
      data-revealed={revealed}
      style={{ '--reveal-delay': `${delay}ms` }}
      className={`reveal ${className}`}
    >
      {children}
    </div>
  )
}
