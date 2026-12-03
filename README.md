# Ayush Dwivedi — Portfolio

Responsive React, TypeScript, Vite, and Tailwind portfolio featuring project case studies, a dual-row technology marquee, certificate previews, and a Formspree contact form.

## Development

```sh
npm ci
npm run dev
```

## Quality checks

```sh
npm run lint
npm test
npm run e2e
npm run build
```

Playwright requires Chromium. Install it with `npx playwright install chromium` if it is not already available. The contact form E2E test intercepts Formspree and does not send a real message.

## Deploying to Vercel

Import this repository into Vercel. The existing Vite defaults use `npm run build` and `dist` as the output directory. Add `VITE_SITE_URL` in Vercel project settings with the production origin (for example, `https://portfolio.example`) so the build writes canonical, social image, sitemap, and robots URLs. No API secrets are required to build. The Formspree endpoint is already configured in `src/components/Contact.tsx`.

The deployment hostname is not stored in this repository, so domain-specific SEO URLs are generated from `VITE_SITE_URL` at build time.
