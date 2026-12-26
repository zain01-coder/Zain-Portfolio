import { useRef, useState } from 'react'
import { contact } from '../../content/content.js'
import Icon from '../ui/Icon.jsx'
import Logo from '../ui/Logo.jsx'
import mailto from './mailto.js'
import sendMessage from './sendMessage.js'

const { form } = contact

function Field({ as: Tag = 'input', name, label, error, ...props }) {
  const errorId = `contact-${name}-error`

  return (
    <div className="field">
      <Tag
        id={`contact-${name}`}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {/* After its input, so CSS can move it up when that is focused or filled */}
      <label htmlFor={`contact-${name}`}>{label}</label>
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

export default function ContactForm() {
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)
  const busy = useRef(false) // set at once, so a double click sends only one message

  async function onSubmit(event) {
    event.preventDefault()
    if (busy.current) return
    const formElement = event.currentTarget
    const values = Object.fromEntries(new FormData(formElement))
    const missing = Object.keys(form.errors).filter((name) =>
      name === 'email' ? !/^\S+@\S+\.\S+$/.test(values.email.trim()) : !values[name].trim(),
    )

    setErrors(Object.fromEntries(missing.map((name) => [name, form.errors[name]])))
    setStatus('')
    if (missing.length > 0) {
      formElement.elements[missing[0]].focus()
      return
    }

    if (!contact.formKey && !contact.email) {
      // Only reachable while developing: without a key the form is not published
      setStatus('Add your formKey in content.js first, then this will send.')
      return
    }
    if (!contact.formKey) {
      window.location.href = mailto(contact.email, values)
      setStatus(`${form.appSent} ${contact.email}`)
      return
    }

    busy.current = true
    setSending(true)
    try {
      await sendMessage(contact.formKey, values)
      formElement.reset()
      setStatus(form.sent)
    } catch {
      setStatus(
        contact.email ? `${form.failed} ${form.failedWrite} ${contact.email}` : form.failed,
      )
    } finally {
      busy.current = false
      setSending(false)
    }
  }

  // A message goes away as soon as its field is being corrected
  function onInput({ target }) {
    setErrors((now) => (now[target.name] ? { ...now, [target.name]: undefined } : now))
  }

  return (
    <form noValidate onSubmit={onSubmit} onInput={onInput} className="contact-card">
      <div className="contact-top">
        <div>
          <h3 className="contact-title">{form.title}</h3>
          <p className="mt-2 text-grey-on-light">{form.intro}</p>
        </div>
        <span aria-hidden="true" className="stamp">
          <Logo />
        </span>
      </div>

      <div className="contact-names">
        <Field
          name="firstName"
          label={form.firstName}
          error={errors.firstName}
          placeholder={form.firstNameHint}
          autoComplete="given-name"
          required
        />
        <Field
          name="lastName"
          label={form.lastName}
          placeholder={form.lastNameHint}
          autoComplete="family-name"
        />
      </div>
      <Field
        name="email"
        type="email"
        label={form.email}
        error={errors.email}
        placeholder={form.emailHint}
        autoComplete="email"
        required
      />
      <Field
        as="textarea"
        name="message"
        label={form.message}
        error={errors.message}
        placeholder={form.messageHint}
        rows={4}
        required
      />

      {/* Hidden from people; only bots tick it, and those messages are dropped */}
      <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" hidden />

      <div className="contact-send">
        <p role="status" className="contact-status">
          {status || (!contact.formKey && contact.email && form.appNote)}
        </p>
        {/* Not `disabled`, which would drop the keyboard focus while sending */}
        <button type="submit" aria-disabled={sending} className="button button-dark">
          {sending ? form.sending : contact.email && !contact.formKey ? form.appSubmit : form.submit}
          {!sending && <Icon name="arrow" className="button-arrow" />}
        </button>
      </div>
    </form>
  )
}
