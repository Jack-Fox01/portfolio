import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App.jsx'

let consoleError
beforeEach(() => {
  consoleError = vi.spyOn(console, 'error')
  window.matchMedia = () => ({ matches: false })
  Element.prototype.scrollIntoView = vi.fn()
  window.scrollY = 0
})
afterEach(() => {
  // Catches React key warnings and any other React complaint.
  expect(consoleError).not.toHaveBeenCalled()
  cleanup()
  vi.restoreAllMocks()
})

const field = (name) => screen.getByLabelText(name)
const errorOf = (name) => document.getElementById(field(name).getAttribute('aria-describedby'))?.textContent
const submit = (user) => user.click(screen.getByRole('button', { name: 'Submit' }))
async function fill(user) {
  await user.type(field('Name'), 'Ana Ruiz')
  await user.type(field('Email Address'), 'ana@example.com')
  await user.selectOptions(field('Type of enquiry'), 'Other')
  await user.type(field('Your message'), 'We have a junior role you might like.')
}

describe('page', () => {
  it('has five social links that open in new tabs', () => {
    render(<App />)
    const links = within(screen.getByRole('navigation', { name: 'Social media' })).getAllByRole('link')
    expect(links).toHaveLength(5)
    for (const link of links) {
      expect(link.target).toBe('_blank')
      expect(link.href).toMatch(/^https:/)
    }
  })

  it('has two section links that scroll smoothly', async () => {
    render(<App />)
    const links = within(screen.getByRole('navigation', { name: 'Page sections' })).getAllByRole('link')
    expect(links.map((a) => a.textContent)).toEqual(['Projects', 'Contact Me'])
    for (const link of links) await userEvent.click(link)
    const { mock } = Element.prototype.scrollIntoView
    expect(mock.contexts.map((el) => el.id)).toEqual(['projects', 'contact'])
    expect(mock.calls.every(([options]) => options.behavior === 'smooth')).toBe(true)
  })

  it('shows four cards with a title, description and See more', () => {
    render(<App />)
    const cards = screen.getAllByRole('listitem')
    expect(cards).toHaveLength(4)
    for (const card of cards)
      expect([...card.querySelector('.card-body').children].map((el) => el.tagName)).toEqual(['H3', 'P', 'A'])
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
  it('requires each field once it has been visited', async () => {
    const user = userEvent.setup()
    render(<App />)
    for (const name of ['Name', 'Email Address', 'Your message']) {
      expect(errorOf(name)).toBeUndefined()
      await user.click(field(name))
      await user.tab()
      expect(errorOf(name)).toBe('Required')
    }
  })

  it('checks the email format and message length', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.type(field('Email Address'), 'ana@')
    await user.type(field('Your message'), 'x'.repeat(24))
    await user.tab()
    expect(errorOf('Email Address')).toBe('Invalid email address')
    expect(errorOf('Your message')).toBe('Must be at least 25 characters')
    await user.type(field('Your message'), 'x')
    expect(errorOf('Your message')).toBeUndefined()
  })

  it('marks all three fields when an empty form is submitted', async () => {
    const user = userEvent.setup()
    render(<App />)
    await submit(user)
    expect(screen.getAllByText('Required')).toHaveLength(3)
  })

  it('shows a spinner, keeps the values on failure, then clears them on success', async () => {
    const random = vi.spyOn(Math, 'random').mockReturnValue(0.1)
    const user = userEvent.setup()
    render(<App />)
    await fill(user)
    await submit(user)
    expect(document.querySelector('.spinner')).toBeTruthy()
    const failed = await screen.findByRole('alert', {}, { timeout: 3000 })
    expect(failed.textContent).toBe('OopsSomething went wrong, please try again later')
    expect(document.querySelector('.spinner')).toBeNull()
    expect(field('Name').value).toBe('Ana Ruiz')

    random.mockReturnValue(0.9)
    await submit(user)
    await waitFor(() => screen.getByText('All good!'), { timeout: 3000 })
    screen.getByText('Thanks for your submission Ana Ruiz, we will get back to you shortly!')
    for (const name of ['Name', 'Email Address', 'Your message']) expect(field(name).value).toBe('')
    expect(field('Type of enquiry').value).toBe('hireMe')
  }, 10000)
})
