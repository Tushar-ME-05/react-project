# Tushar Meshram: Developer Portfolio

React + Vite + React Router + Framer Motion + Three.js. Nine pages, each with its own animated planet.

## Before you deploy
All content is in `public/portfolio-data.json`.

1. **Set your email (required).** `contact.email` is the placeholder `add-your-email@example.com`. Replace it with your own address. The email buttons, mailto links and contact form all read this value.
2. **Resume.** Put `resume.pdf` in `public/` and set `contact.resumeUrl` to `"/resume.pdf"`. Until then, the button tells visitors the file is not online yet.
3. **Contact form (optional).** By default the form opens the visitor's email app with the message filled in. To receive messages directly, create a form at a service such as Formspree and put its URL in `contact.formEndpoint`.
4. **Check the content.** Review the CodeInsight description and links, the mini projects, and add a duration for Kalavti Technology if you want one shown.

## Run locally
Needs Node.js 20.19+ or 22.12+.

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/
    npm run preview

## Deploy to Vercel
**From GitHub:** push this folder to a new repository, then in Vercel choose *Add New > Project*, import it and click *Deploy*.

**From the terminal:**

    npm i -g vercel
    vercel          # preview
    vercel --prod   # production

Settings (already in `vercel.json`): build command `npm run build`, output directory `dist`, all routes rewritten to `index.html`.

## Structure
    public/            portfolio-data.json, favicon, Earth texture
    src/pages/         one file per page (lazy loaded)
    src/components/    shared UI and hobby scenes
    src/three/         planet, shader and guitar scenes (loaded on demand)
    src/index.css      all styling

## Notes
- Animations pause off-screen and respect the "reduce motion" setting. The custom cursor appears only with a mouse.
- Project and experience illustrations are decorative, not screenshots of real work.
- Skills show no percentages.
- Earth image: NASA Blue Marble, taken from the `three-globe` package's example assets.
