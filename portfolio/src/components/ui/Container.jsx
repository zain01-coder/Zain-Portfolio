// Shared page width and side padding, so everything lines up.
export default function Container({ className = '', children }) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-5 md:px-10 ${className}`}>
      {children}
    </div>
  )
}
