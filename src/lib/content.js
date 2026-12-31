import cashUp from '../assets/cash-up.webp'
import littleLemon from '../assets/little-lemon.webp'
import pomodoro from '../assets/pomodoro.webp'
import realSpice from '../assets/real-spice.webp'

// Medium, Stack Overflow and X open the sites' home pages for now.
// Replace each url with your own profile address.
export const SOCIALS = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/Jack-Fox01' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/jack-fox-a818132a4/' },
  { id: 'medium', label: 'Medium', url: 'https://medium.com/' },
  { id: 'stackoverflow', label: 'Stack Overflow', url: 'https://stackoverflow.com/' },
  { id: 'x', label: 'X', url: 'https://x.com/' },
]

export const PROJECTS = [
  {
    title: 'Little Lemon',
    description: 'A restaurant site with table booking, built with React. Guests choose a date, party size and time, and no table is ever booked twice.',
    image: littleLemon,
    alt: 'Little Lemon home page with a large lemon slice beside the restaurant name',
    url: 'https://jack-fox01.github.io/little-lemon/',
  },
  {
    title: 'Pomodoro',
    description: 'A focus timer in JavaScript that makes you win a quick game before you can quit early. It tracks streaks and levels up an avatar.',
    image: pomodoro,
    alt: 'Pomodoro timer set to a 25 minute focus session',
    url: 'https://github.com/Jack-Fox01/Pomodoro',
  },
  {
    title: 'Real Spice',
    description: 'An unofficial redesign, still in progress, for an Indian takeaway in Leven. It aims to make about 250 dishes easy to browse on a phone.',
    image: realSpice,
    alt: 'Real Spice header with opening hours, dish search and filters',
    url: 'https://jack-fox01.github.io/real-spice/',
  },
  {
    title: 'Cash-up calculator',
    description: 'A Python command-line tool for counting a till. It totals the notes and coins, then says what to take out to get back to £100.',
    image: cashUp,
    alt: 'Terminal showing a till count of £371 and the notes to remove',
    url: 'https://github.com/Jack-Fox01/HospoCashUpCalc',
  },
]
