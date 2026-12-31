import { useId, useRef, useState } from 'react'
import useSubmit, { IS_SIMULATED } from '../hooks/useSubmit.js'
import { SOCIALS } from '../lib/content.js'
import { EMPTY, TYPES, validate } from '../lib/validate.js'
import Alert from './Alert.jsx'

const LINKEDIN = SOCIALS.find((social) => social.id === 'linkedin').url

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

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [touched, setTouched] = useState({})
  const { isLoading, response, submit } = useSubmit()
  const form = useRef(null)
  const errors = validate(values)

  const shown = (name) => (touched[name] ? errors[name] : undefined)
  const bind = (name) => ({
    name,
    value: values[name],
    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
    onBlur: () => setTouched((t) => ({ ...t, [name]: true })),
  })

  async function onSubmit(event) {
    event.preventDefault()
    if (isLoading) return
    const [firstInvalid] = Object.keys(errors)
    if (firstInvalid) {
      setTouched({ firstName: true, email: true, comment: true })
      form.current.elements[firstInvalid].focus()
      return
    }
    const result = await submit(values)
    if (result.type === 'success') {
      setValues(EMPTY)
      setTouched({})
    }
  }

  return (
    <section className="contact" id="contact" tabIndex={-1}>
      <div className="wrap contact-column">
        <h2>Contact me</h2>
        <form ref={form} onSubmit={onSubmit} noValidate>
          <Field label="Name" error={shown('firstName')}>
            {(a) => <input autoComplete="given-name" required {...a} {...bind('firstName')} />}
          </Field>
          <Field label="Email Address" error={shown('email')}>
            {(a) => <input type="email" autoComplete="email" required {...a} {...bind('email')} />}
          </Field>
          <Field label="Type of enquiry">
            {(a) => (
              <select {...a} {...bind('type')}>
                {Object.entries(TYPES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            )}
          </Field>
          <Field label="Your message" error={shown('comment')}>
            {(a) => <textarea rows="7" required {...a} {...bind('comment')} />}
          </Field>
          <button className="button" type="submit" aria-disabled={isLoading} aria-label={isLoading ? 'Submitting' : undefined}>
            {isLoading ? <span className="spinner" /> : 'Submit'}
          </button>
          {response && <Alert {...response} />}
          {IS_SIMULATED && (
            <p className="note">
              This is a course demo with a simulated server, so messages aren’t delivered. To reach me, use{' '}
              <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
