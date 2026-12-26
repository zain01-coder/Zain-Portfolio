// A link that opens the visitor's email app with the message already written.
export default function mailto(to, { firstName, lastName, email, message }) {
  const name = `${firstName.trim()} ${lastName.trim()}`.trim()
  const subject = encodeURIComponent(`Message from ${name}`)
  const text = `${message.trim()}\n\n${name}\n${email.trim()}`
  return `mailto:${to}?subject=${subject}&body=${encodeURIComponent(text.replace(/\r?\n/g, '\r\n'))}`
}
