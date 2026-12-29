# website

Personal website built with [Astro](https://astro.build).

```bash
npm install
npm run dev     # local preview
npm run build   # builds the site into docs/ and, with LaTeX installed, the CV PDF
```

Pushing to `main` builds and publishes the site with GitHub Actions, so `docs/` is not committed.
The CV PDF is not built on GitHub: after changing CV content, run `npm run build` and commit `public/`.

The previous Quarto version of the site is on the `quarto-site` branch.
