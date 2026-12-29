# Jeff Worldwide: exact built code, build project

This project wraps the exact built website code so it can run on your own domain.

## What is exact and what is new

Exact, unchanged:
- `src/App.tsx`
- `src/index.css`
- every file in `src/assets/`

New wrapper files around it:
- `package.json` lists React, the icon library, Vite, Tailwind and PostCSS
- `index.html` is the browser entry page with the Jeff Worldwide title
- `src/main.tsx` starts React and loads `App.tsx`
- `vite.config.js` builds the site and maps the internal preview image paths in `App.tsx` to `src/assets/`
- `tailwind.config.js` and `postcss.config.js` generate the real CSS from the Tailwind classes
- `netlify.toml` tells Netlify: build with `npm run build`, publish `dist`, use Node 20

The internal preview manifest from the original archive is not included. It is not website code and the live site does not need it.

## Why renaming or drag-and-drop of the source fails

A browser only runs HTML, CSS and JavaScript. `App.tsx` is TypeScript plus JSX, it imports React and icons, and its image paths point at an internal preview location. Renaming it to `.html` does not translate any of that.

The Tailwind classes in `App.tsx` are also not CSS yet. Tailwind has to scan the code and generate the stylesheet, replacing the `@tailwind` lines in `index.css`.

The build is the translator. It converts `App.tsx` to JavaScript, bundles React and the icons, copies and renames the images, generates the CSS, and outputs a finished `dist/` folder. That `dist/` folder is what a domain serves.

## Deploy on Netlify with your own domain

Recommended, repeatable way:

1. Unzip this project.
2. Put the unzipped folder contents in a GitHub repository. `package.json` must be at the repository root.
3. In Netlify choose Add new site, then Import an existing project, then GitHub, and select the repository.
4. Build command: `npm run build`. Publish directory: `dist`. The included `netlify.toml` already sets both, plus Node 20.
5. Deploy. Netlify installs the packages, runs the build, and publishes `dist/`.
6. Open the temporary Netlify address and check the logo, cars, CEO photo, prices, WhatsApp buttons and mobile layout.
7. In Netlify open Domain management and add your domain.
8. At your domain registrar DNS, remove old parking records for `@` and `www`, then add:
   - A record, name `@`, value `75.2.60.5`
   - CNAME record, name `www`, value your site address ending in `.netlify.app`
   Use the exact values Netlify shows for your site if they differ.
9. Wait for DNS, then in Netlify enable HTTPS and force HTTPS.

## Local build instead

With Node 18 or newer:

```bash
npm install
npm run build
```

Then deploy the generated `dist/` folder. Do not deploy the project folder itself as static files, and do not rename `App.tsx` to `index.html`.

## Updating later

Change code in the repository and push. Netlify rebuilds and republishes automatically. Keep `src/App.tsx` as the single source of the page content and layout.
