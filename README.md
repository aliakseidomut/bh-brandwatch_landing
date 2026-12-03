# IRISBRAND

React landing page for brand monitoring and review analysis from agreed sources.

## Development

Requires Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Edit `src/components/`, `src/styles/`
and `public/assets/`. React state drives the hero rotation, mobile navigation,
feature tabs, source examples, business selection and demo form.
Animations respect reduced-motion preferences.

## Checks and production build

```sh
npm test
npm run build
npm run preview
```

Vite builds the site into `docs/`, using relative asset URLs suitable for GitHub
Pages at https://aliakseidomut.github.io/bh-brandwatch_landing/.
GitHub Pages publishes `docs/` from `main`. Deploy by committing the source and
generated `docs/` output, then pushing to `main`. A local build alone does not
update the public website.

`src/` and `public/` are the source of truth. Do not edit the generated `docs/` output manually.

The form validates input but does not send or store submissions. Product
examples use illustrative data. Sources, including specific social accounts,
communities and channels, are agreed before launch; full internet coverage is
not promised.
