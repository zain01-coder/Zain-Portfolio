import Icon from './Icon.jsx'

// A fully rounded link: "solid" for the main action, "outline" for the rest.
// `icon` sits before the label; `arrow` adds one after it.
export default function Button({ href, variant = 'solid', size = 'md', icon, arrow, children }) {
  return (
    <a href={href} className={`button button-${variant} button-${size}`}>
      {icon && <Icon name={icon} />}
      {children}
      {arrow && <Icon name="arrow" className="button-arrow" />}
    </a>
  )
}
