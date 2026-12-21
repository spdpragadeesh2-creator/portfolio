# Pragadeesh S · Portfolio

A responsive, single-page portfolio built with React, Vite, Tailwind CSS, Framer Motion and Lucide. The production build serves the typeface, hero graphic and project illustrations locally.

## Run locally

Install Node.js 22.12 or newer. In this folder, run the following commands.

```sh
npm ci
npm run dev
```

Open the local address Vite prints. To check the production build, run `npm run build` and then `npm run preview`.

## Update the content

Edit [src/portfolio.js](src/portfolio.js). It contains the biography, education, contact details, projects, skills, experience and achievements. The name, role and introduction also populate the page metadata when Vite builds the site. Restart the dev server after changing metadata.

- **Resume** — Review the PDF for private information, including its metadata. Place only the approved file in `public/` and set `resume: 'resume.pdf'` to match its filename. Both buttons then download that file. With `resume: null`, they open an email request dialog.
- **Photo** — Put a square professional image in `public/` and set `photo: './portrait.webp'` or use your actual filename. Set it to `null` to restore the glass PS monogram.
- **Profiles** — Set `socials.github` and `socials.linkedin` to your public HTTPS profile URLs. Leave them empty to keep the icons hidden.
- **Projects** — Each of the five entries accepts a public GitHub URL in `github` and an HTTPS link in `demo`. Empty or malformed values are hidden. Verify that the destinations actually work before publishing. Keep the IDs unchanged so the project illustrations remain connected.

Every file in `public/` ships with the site, including files the page does not link to. Keep personal documents and secrets out of this directory and out of the client code. No server, analytics account, form service or environment variables are needed. The contact link opens the visitor's default email application.

## Build and deploy

Import the source folder as a Vite project on Vercel. Use `npm run build` as the build command and `dist` as the output directory. The site uses in-page anchors for navigation. All sections work at the same URL.

For a portable preview, run `npm run offline`. Open the generated `Pragadeesh-Portfolio.html` in a modern browser. The bundled version includes the original monogram, project artwork, styles, scripts and font. If you later configure an optional photo or PDF, copy those files next to the HTML file at the configured relative paths.

## Design files

The background mesh is drawn by [ParticleField.jsx](src/ParticleField.jsx). Each project illustration is an original SVG in [ProjectArt.jsx](src/ProjectArt.jsx). See [artwork.md](artwork.md) for the hero asset and its generation prompt. Third-party notices are in [public/notices.txt](public/notices.txt).
