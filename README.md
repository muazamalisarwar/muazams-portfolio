# Muazam Ali — Portfolio

Next.js portfolio for Muazam Ali, AI/ML Developer and Generative AI Engineer.

## Development

```sh
npm ci
npm run dev
```

## Production checks

```sh
npm run build
npm run start
npm run lint
```

The project has existing ESLint findings in animation and API components. The CV content update does not add findings. Kanit is bundled through `@fontsource/kanit` and `next/font/local`, so production builds do not fetch Google Fonts.

## Updating content

- `src/data/portfolio.ts` contains the profile, experience, education, skills, services, featured AI work, and chatbot knowledge base.
- `src/components/AIProjectCards.tsx` displays the same featured AI work on the home and projects pages.
- `src/app/projects/page.tsx` retains the broader software project catalogue.
- `public/Muazam_Ali_Resume.pdf` is the downloadable CV. Keep the repository-root copy in sync.

The latest profile update uses the supplied AI/ML CV and preserves earlier portfolio experience and projects. BS dates are intentionally omitted at the owner's request because the source dates conflict; the semester and CGPA follow the CV. The downloadable CV is the supplied original, unchanged.

Pushes to the repository's `master` branch are intended to trigger its connected Vercel deployment. Manage API credentials in Vercel environment settings; do not commit secrets.
