# Portfolio

Jack Fox's portfolio, a single page built with React.

**Live site:** https://jack-fox01.github.io/portfolio/

Every push to `main` runs the tests and republishes the site.

- A header with five social links and two smooth-scrolling section links. It slides away on the way down and back on the way up.
- A landing section with a photo, greeting and short bio
- Four featured projects in a 2x2 grid (one column on phones)
- A controlled contact form with validation, a loading spinner, and success and error alerts

## Run it

```bash
npm install
npm run dev
```

`npm test` runs the tests and `npm run build` writes the site to `dist/`.

React and React DOM are the only runtime dependencies. Vite builds the site and Vitest tests it.

## Change the content

Projects and social links are in `src/lib/content.js`. The bio is in `src/components/Landing.jsx`.

## Connect the contact form

By default the form talks to a simulated server that fails half the time, so both alerts can be tested. Nothing is delivered. To receive messages, give it a real address. Copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT` to an address that accepts a JSON POST, such as a Formspree form. For the live site, add a repository variable with the same name under Settings > Secrets and variables > Actions > Variables, then run the Publish site workflow again.
