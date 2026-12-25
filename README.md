# Prudhvi Sairam Chundru

[Live portfolio](https://prudhvi-19.github.io/portfolio/) · [Résumé](https://prudhvi-19.github.io/portfolio/files/Prudhvi_Sairam_Chundru_Resume.pdf)

This React site covers work in applied AI, payments and developer tools. The [interactive example](https://prudhvi-19.github.io/portfolio/#example) uses fictional records. Every decision runs locally. The [evaluation explorer](https://prudhvi-19.github.io/portfolio/#nlp) compares published logistic regression counts with our saved DistilBERT results on the Jigsaw test set.

## Development

Use Node.js 22 or later and npm. Run `npm ci` and `npm start` for development. The base path is `/portfolio/`.

- `npm test -- --watchAll=false --runInBand` runs the tests.
- `npm run build` bundles the site and renders the React page to static HTML. The browser hydrates the same markup. The production output is in `build/`.
- `npm run deploy` creates a production build and publishes it to the `gh-pages` branch. This changes the live site.

## Maintenance

- Update profile, experience, education, awards, skills and projects under `src/data/`. Use public descriptions and keep private source material out of the repository.
- Replace the résumé in `public/files/` with the reviewed public version. The filename is referenced in `src/data/personalInfo.js`.
- See [recovery.js](src/data/recovery.js) for the example scenarios and decision logic. [projects.js](src/data/projects.js) links to the raw evaluation counts. Keep model-specific results separate.
- Use a mocked Formspree response when testing the contact form. The form has a direct submission fallback for browsers without JavaScript.
- Drag the knot or use the arrow keys when it has keyboard focus. Home restores the initial view.
