# Portfolio

Jack Fox's portfolio, a single page built with React.

- A header with social links and smooth-scrolling section links. It slides away on the way down and back on the way up.
- A landing section with a photo and short bio
- Four featured projects in a 2x2 grid (one column on phones)
- A contact form with validation, sending, success and error states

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

The form checks messages but does not send them until it has somewhere to send them. Copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT` to an address that accepts a JSON POST, such as a Formspree form.
