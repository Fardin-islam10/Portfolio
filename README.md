# S M Fardin Islam — Portfolio

Personal engineering portfolio built with **Next.js 16 (App Router)**, React 19, TypeScript, Tailwind CSS v4, Framer Motion, Three.js (React Three Fiber), and Resend for contact email. Warm cream & terracotta — the *Sun & Terracotta* theme — with a supported dark toggle.

Typography: Fraunces (display), DM Sans (body), DM Mono (labels).

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other commands:

```bash
npm run lint       # ESLint
npm run build      # production build + typecheck
npm run start      # serve production build
npm run generate:favicon  # regenerate favicon.ico from src/app/icon.svg
```

## Replacing your content

Everything content-related lives in typed data files — no component edits needed:

| What            | File                                   |
| --------------- | -------------------------------------- |
| Name / links / CV path | `src/data/profile.ts`           |
| Nav links       | `src/data/navigation.ts`               |
| Projects        | `src/data/projects.ts` (add to the array) |
| Research        | `src/data/research.ts`                 |
| Skills          | `src/data/skills.ts` — keep entries truthful (only technologies you've actually used) |
| Learning        | `src/data/learning.ts`                 |
| Education       | `src/data/education.ts`                |
| Certifications  | `src/data/certifications.ts` — section hides automatically while the array is empty |

### Assets

- **Profile photo** → `public/images/profile.jpg`. If the file is missing, the hero shows a generated "SF" monogram instead.
- **Project images** → `public/images/projects/<name>.png` (reference via `image` on each project).
- **CV / resume** → `public/resume/Fardin-Islam-CV.pdf`. While missing, every "Download CV" control shows a disabled "CV coming soon" state — add the PDF to enable them.
- **Favicon** → `src/app/icon.svg` (run `npm run generate:favicon` after changing it to update the `.ico`).
- **Canonical site URL** → set `siteUrl` in `src/data/profile.ts`.
- **Case studies** → add a `caseStudy` block to any project in `src/data/projects.ts`; the `/projects/[slug]` page renders automatically from whatever fields you fill (empty fields are skipped).

## Contact form email

The form posts to `/api/contact`, which validates input with **zod**, applies rate limiting, and sends email via Resend.

```bash
cp .env.example .env.local
```

```env
RESEND_API_KEY=re_...        # https://resend.com
CONTACT_EMAIL=s.m.fardin75@gmail.com
CONTACT_FROM=Portfolio <onboarding@resend.dev>
```

### Optional integrations

- **`GITHUB_TOKEN`** — the GitHub section calls the public API without it; add a token to raise the rate limit for heavier fetches. The section falls back to a "Visit GitHub" card if the API is unavailable.
- **`UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`** — enables distributed rate limiting for `/api/contact` (a simple in-memory sliding window is used when not set).

Notes:

- Server-side validation, honeypot, a minimum-submit-time check, and rate limiting guard the endpoint.
- Secrets are only read on the server (`src/lib/*`) — never in client code.
- Locally without `RESEND_API_KEY`, the route logs instead of failing so the flow stays testable; in production it returns an error response.

## Structure

```
src/
├── app/              # layout, page, projects, api/contact, error, loading, sitemap, robots, og image
├── components/
│   ├── layout/       # Navbar, Footer, ThemeToggle
│   ├── sections/     # Hero, About, Skills, Projects, Research, Learning, Education, GitHub, Contact
│   ├── 3d/           # HeroScene, SceneCanvas, StaticScene, SceneFallback (+ scene/AbstractSystem)
│   └── ui/           # Button, SectionHeading, Reveal, TechIcon, Chip, ContactForm, CopyEmail
├── data/             # all typed, editable content
└── lib/              # utils, email, files, github, validators, rate-limit
```

## Deployment

Push the repo to GitHub and import it on [Vercel](https://vercel.com) — the `next build` pipeline works as-is. Add the `RESEND_API_KEY` / `CONTACT_EMAIL` / `CONTACT_FROM` (and optional `GITHUB_TOKEN` / `UPSTASH_*`) environment variables, set your custom domain, then update `siteUrl` in `src/data/profile.ts`.