import { useEffect, useId, useRef, useState } from 'react'
import useSubmit from '../hooks/useSubmit.js'
import { SOCIALS } from '../lib/content.js'
import { EMPTY, TYPES, validate } from '../lib/validate.js'

const LINKEDIN = SOCIALS.find((social) => social.id === 'linkedin').url
const linkedIn = <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>

function Field({ label, error, children }) {
  const id = useId()
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': error ? `${id}-error` : undefined })}
      {error && <p className="error" id={`${id}-error`}>{error}</p>}
    </div>
  )
}

function Result({ status, name }) {
  const box = useRef(null)
  useEffect(() => box.current.focus(), [])
  return (
    <div className={`result result-${status}`} role={status === 'failed' ? 'alert' : 'status'} tabIndex={-1} ref={box}>
      {status === 'sent' && <p><strong>Thanks, {name}. Your message is on its way.</strong></p>}
      {status === 'demo' && (
        <p><strong>Thanks, {name}. Your message passed every check.</strong> This form isn’t connected to my inbox yet, so please reach me on {linkedIn}.</p>
      )}
      {status === 'failed' && (
        <p><strong>Your message didn’t send.</strong> It’s still in the form, so you can try again, or reach me on {linkedIn}.</p>
      )}
    </div>
  )
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [touched, setTouched] = useState({})
  const [sender, setSender] = useState('')
  const { status, submit } = useSubmit()
  const form = useRef(null)
  const errors = validate(values)
  const sending = status === 'sending'

  const shown = (name) => (touched[name] ? errors[name] : undefined)
  const bind = (name) => ({
    name,
    value: values[name],
    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
    onBlur: () => setTouched((t) => ({ ...t, [name]: true })),
  })

  async function onSubmit(event) {
    event.preventDefault()
    if (sending) return
    const [firstInvalid] = Object.keys(errors)
    if (firstInvalid) {
      setTouched({ name: true, email: true, message: true })
      form.current.elements[firstInvalid].focus()
      return
    }
    setSender(values.name.trim().split(/\s+/)[0])
    if (await submit(values)) {
      setValues(EMPTY)
      setTouched({})
    }
  }

  return (
    <section className="contact" id="contact" tabIndex={-1}>
      <div className="wrap contact-row">
        <div>
          <h2>Contact me</h2>
          <p>Have a role, a project or a question? Tell me a bit about it.</p>
        </div>
        <form ref={form} onSubmit={onSubmit} noValidate>
          <Field label="Name" error={shown('name')}>
            {(a) => <input autoComplete="name" required {...a} {...bind('name')} />}
          </Field>
          <Field label="Email" error={shown('email')}>
            {(a) => <input type="email" autoComplete="email" required {...a} {...bind('email')} />}
          </Field>
          <Field label="What is it about?">
            {(a) => (
              <select {...a} {...bind('type')}>
                {Object.entries(TYPES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            )}
          </Field>
          <Field label="Message" error={shown('message')}>
            {(a) => <textarea rows="6" required {...a} {...bind('message')} />}
          </Field>
          <button className="button" type="submit" aria-disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
          {['sent', 'demo', 'failed'].includes(status) && <Result status={status} name={sender} />}
        </form>
      </div>
    </section>
  )
}
