# Muazam Ali — Portfolio

A focused AI/ML portfolio built with Next.js. The site uses a responsive editorial layout, system fonts, and server-rendered content.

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

Legacy components outside the active pages have existing ESLint findings. The redesigned pages and shared components pass ESLint.

## Content and structure

- `src/app/page.tsx`: introduction, selected work, AI experience, about/education, and contact.
- `src/app/projects/page.tsx`: selected AI work and a curated repository list.
- `src/components/PortfolioShell.tsx`: shared navigation and footer.
- `src/components/SelectedWork.tsx`: shared project cards with conceptual workflow diagrams.
- `src/app/globals.css`: responsive styles, focus states, and reduced-motion support.
- `src/data/portfolio.ts`: source profile and project information.
- `public/Muazam_Ali_Resume.pdf`: downloadable CV, synchronized with the repository-root copy.

The design does not load the old video, particles, preloader, sticky card animations, chatbot popup, services catalogue, or certificate gallery. Contact uses direct email and profile links.

Profile content uses the supplied AI/ML CV and earlier portfolio information. BS dates remain omitted at the owner's request; the downloadable CV is the supplied original, unchanged. Earlier details remain available in the source data and Git history.

Pushes to `master` trigger the connected Vercel deployment. Keep service credentials in Vercel environment settings, never in Git.
