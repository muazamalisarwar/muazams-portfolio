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

## Cinematic design refinements

The original video, dark palette, particles, sections, and stacked cards are preserved. Glass surfaces have clearer contrast; card stacking is enabled only on large, tall screens without a reduced-motion preference. The page includes a reading-progress indicator and a back-to-top link. Anchor scrolling is handled by Lenis; chat, certificate previews, and scrollable experience cards retain their own scrolling.

## API configuration and checks

- `GROQ_API_KEY`: preferred server-side key for AI responses. Set it in Vercel's Production and Preview environment settings, then redeploy. Never use a `NEXT_PUBLIC_` prefix or commit the key.
- `GROQ_MODEL`: optional model override; defaults to `openai/gpt-oss-20b`, the model selected in the owner's Groq account. The Vercel value should contain only the model ID, without a `GROQ_MODEL=` prefix.
- `GOOGLE_GENERATIVE_AI_API_KEY`: legacy provider, used only when `GROQ_API_KEY` is absent so the existing deployment keeps working during migration.
- `GOOGLE_AI_MODEL`: optional model override; defaults to `gemini-flash-latest`.
- `RESEND_API_KEY`: required for contact delivery.
- `CONTACT_FROM_EMAIL`: optional verified Resend sender; defaults to the existing onboarding sender.

The chat route waits for a nonempty provider answer, with a 20-second timeout, before returning the AI SDK message stream. Provider failures return a recoverable error instead of an empty successful stream. The contact form reports success only after provider acceptance; delivery to an inbox still depends on the mail service.

Run `npm run test:api` for route contract checks using mocked providers. These tests never send real email and do not establish live provider availability. Test chatbot answers against the deployed site separately. Keep all credentials in Vercel settings, not in Git.
