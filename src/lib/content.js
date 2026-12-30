import cashUp from '../assets/cash-up.webp'
import littleLemon from '../assets/little-lemon.webp'
import pomodoro from '../assets/pomodoro.webp'
import realSpice from '../assets/real-spice.webp'

export const SOCIALS = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/Jack-Fox01' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/jack-fox-a818132a4/' },
]

export const PROJECTS = [
  {
    title: 'Little Lemon',
    tech: 'React',
    text: 'A restaurant site with table booking. Guests choose a date, party size and time, and no table is ever booked twice.',
    image: littleLemon,
    alt: 'Little Lemon home page with a large lemon slice beside the restaurant name',
    code: 'https://github.com/Jack-Fox01/little-lemon',
    live: 'https://jack-fox01.github.io/little-lemon/',
  },
  {
    title: 'Pomodoro',
    tech: 'JavaScript, HTML and CSS',
    text: 'A focus timer that makes you win a quick game before you can quit early. It tracks streaks and levels up an avatar.',
    image: pomodoro,
    alt: 'Pomodoro timer set to a 25 minute focus session',
    code: 'https://github.com/Jack-Fox01/Pomodoro',
  },
  {
    title: 'Real Spice',
    tech: 'HTML and CSS, in progress',
    text: 'An unofficial redesign for an Indian takeaway in Leven, aimed at making a menu of about 250 dishes easy to use on a phone.',
    image: realSpice,
    alt: 'Real Spice header with opening hours, dish search and filters',
    code: 'https://github.com/Jack-Fox01/real-spice',
    live: 'https://jack-fox01.github.io/real-spice/',
  },
  {
    title: 'Cash-up calculator',
    tech: 'Python',
    text: 'A command-line tool for counting a till. It totals the notes and coins, then says what to take out to get back to £100.',
    image: cashUp,
    alt: 'Terminal showing a till count of £371 and the notes to remove',
    code: 'https://github.com/Jack-Fox01/HospoCashUpCalc',
  },
]
