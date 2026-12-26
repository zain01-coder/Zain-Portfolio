import { accents, firstName, lastName, letters } from './logoPaths.js'

export default function Logo() {
  return (
    <span aria-hidden="true" className="logo">
      <svg viewBox="0 0 1288 974" className="logo-mark">
        <path d={letters} fill="currentColor" />
        <path d={accents} className="logo-accent" />
      </svg>
      <svg viewBox="1288 0 2556 974" className="logo-name">
        <path d={firstName} fill="currentColor" fillRule="evenodd" />
        <path d={lastName} fill="currentColor" fillRule="evenodd" className="logo-last" />
      </svg>
    </span>
  )
}
