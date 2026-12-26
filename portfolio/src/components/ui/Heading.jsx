import useReveal from './useReveal.js'

// Section heading that rises from behind an invisible edge on first view.
export default function Heading({
  as: Tag = 'h2',
  id,
  size = 'text-5xl md:text-7xl',
  children,
}) {
  const [ref, revealed] = useReveal()

  return (
    <Tag
      ref={ref}
      id={id}
      data-revealed={revealed}
      className={`mask font-extrabold tracking-tight ${size}`}
    >
      <span className="mask-line">{children}</span>
    </Tag>
  )
}
