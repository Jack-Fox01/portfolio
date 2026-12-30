import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App.jsx'

beforeEach(() => {
  window.matchMedia = () => ({ matches: false })
  Element.prototype.scrollIntoView = vi.fn()
  window.scrollY = 0
})
afterEach(() => {
  cleanup()
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

async function fill(user) {
  await user.type(screen.getByLabelText('Name'), 'Ana Ruiz')
  await user.type(screen.getByLabelText('Email'), 'ana@example.com')
  await user.type(screen.getByLabelText('Message'), 'We have a junior role you might like.')
}
const send = (user) => user.click(screen.getByRole('button', { name: 'Send message' }))

describe('page', () => {
  it('links to social accounts and scrolls smoothly to sections', async () => {
    render(<App />)
    const socials = within(screen.getByRole('navigation', { name: 'Social media' })).getAllByRole('link')
    expect(socials.map((a) => new URL(a.href).hostname)).toEqual(['github.com', 'www.linkedin.com'])
    await userEvent.click(screen.getByRole('link', { name: 'Contact me' }))
    const { mock } = Element.prototype.scrollIntoView
    expect(mock.contexts[0].id).toBe('contact')
    expect(mock.calls[0][0]).toEqual({ behavior: 'smooth' })
  })

  it('shows four project cards', () => {
    render(<App />)
    expect(screen.getAllByRole('listitem')).toHaveLength(4)
  })

  it('hides the header on the way down and shows it on the way up', () => {
    render(<App />)
    const header = screen.getByRole('banner')
    const scrollTo = (y) => act(() => { window.scrollY = y; fireEvent.scroll(window) })
    scrollTo(600)
    expect(header.className).toContain('header-hidden')
    scrollTo(400)
    expect(header.className).not.toContain('header-hidden')
  })
})

describe('contact form', () => {
  it('reports each invalid field and focuses the first', async () => {
    const user = userEvent.setup()
    render(<App />)
    await send(user)
    for (const text of ['Enter your name.', 'Enter your email address.', 'Write a message.']) screen.getByText(text)
    expect(document.activeElement).toBe(screen.getByLabelText('Name'))
    await user.type(screen.getByLabelText('Email'), 'ana@')
    await user.type(screen.getByLabelText('Message'), 'Too short')
    screen.getByText(/full email address/)
    screen.getByText(/at least 25 characters/)
  })

  it('says nothing was sent when no inbox is connected, then clears the form', async () => {
    vi.stubEnv('VITE_CONTACT_ENDPOINT', '')
    const user = userEvent.setup()
    render(<App />)
    await fill(user)
    await send(user)
    await screen.findByText(/Thanks, Ana/)
    screen.getByText(/isn’t connected to my inbox/)
    expect(screen.getByLabelText('Message').value).toBe('')
  })

  it('posts to the endpoint, and keeps the message if that fails', async () => {
    vi.stubEnv('VITE_CONTACT_ENDPOINT', 'https://forms.test/abc')
    const post = vi.fn().mockResolvedValueOnce({ ok: false }).mockResolvedValueOnce({ ok: true })
    vi.stubGlobal('fetch', post)
    const user = userEvent.setup()
    render(<App />)
    await fill(user)
    await send(user)
    await screen.findByText(/didn’t send/)
    expect(screen.getByLabelText('Name').value).toBe('Ana Ruiz')
    await send(user)
    await screen.findByText(/on its way/)
    expect(JSON.parse(post.mock.calls[1][1].body)).toMatchObject({ email: 'ana@example.com', type: 'work' })
  })
})
