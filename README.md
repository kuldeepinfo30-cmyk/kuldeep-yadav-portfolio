# Kuldeep Yadav — Full-Stack Developer

I’m Kuldeep, an independent full-stack developer based in Delhi. I build web
products end to end — the interface, the API, the data model and the deployment.

This repository is my personal portfolio: a fast, accessible single-page site
with selected case studies, an interactive stack map and a working project
enquiry form.
Live Link- https://kuldeep-yadav-portfolio-gamma.vercel.app/

![Kuldeep Yadav portfolio — hero section](docs/preview.png)

---

## What’s inside

- **A proper portfolio, not a template.** Editorial layout, a warm paper palette
  and a single burnt-sienna accent. Every section is typed and driven from one
  content file.
- **An interactive stack map.** A small Three.js scene that links each core tool
  to the work it shipped in. It lazy-loads, pauses off-screen and falls back to a
  readable list when WebGL is unavailable.
- **Case study dialogs.** Each project opens in an accessible modal with the
  problem, the build notes, the stack and the links that are actually public.
- **A real contact endpoint.** Server-side validation, a honeypot, per-IP rate
  limiting and email delivery — not just a `mailto:` link.
- **Thoughtful defaults.** Reduced-motion support, keyboard-friendly dialogs,
  semantic headings, alt text, sitemap, robots and structured data.

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | React 18, TypeScript, Vite 5, Tailwind CSS |
| Motion / 3D | Framer Motion, Three.js, React Three Fiber |
| Backend | Vercel Node function, Zod |
| Email | Resend over `fetch` |
| Testing | Vitest |
| Tooling | ESLint, Prettier |

## Project structure

```text
.
├── frontend/               # Everything the browser runs
│   ├── public/             # Portrait, OG image, favicon, sitemap, robots
│   ├── src/
│   │   ├── components/     # Nav, Hero, About, Skills, Work, Contact, Footer…
│   │   ├── data/content.ts # All copy, projects, skills and social links
│   │   ├── lib/            # Hooks, video URL helper
│   │   └── three/          # Lazy-loaded stack map
│   └── index.html          # Page shell + SEO metadata
├── backend/                # Contact handler and its tests
│   ├── contact.ts          # Validation → rate limit → delivery
│   ├── lib/enquiry.ts      # Zod schema, plain-text + HTML email rendering
│   └── *.test.ts
├── api/
│   └── contact.ts          # Vercel entry point (forwards to backend/)
├── scripts/                # Local screenshot + OG image helpers
└── vercel.json             # Routing and function config
```

The `frontend/` and `backend/` folders are intentionally separate. The only
file in `api/` is a tiny Vercel adapter, because Vercel discovers functions in
that folder — the actual handler lives in `backend/`.

## Run it locally

You’ll need **Node.js 20 or newer**.

```bash
npm install
cp .env.example .env     # Windows: copy .env.example .env
npm run dev              # http://localhost:5173
```

The Vite dev server also runs the real `/api/contact` handler, so the form works
without a second process.

Other useful commands:

```bash
npm run build      # type-check + production build
npm run preview    # serve the built output
npm run test       # unit tests
npm run typecheck  # TypeScript only
npm run lint       # ESLint
npm run check      # typecheck + lint + test + build
```

## Environment variables

Copy `.env.example` to `.env` and fill in what you need. `.env` is git-ignored;
only the example file is committed.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key used by the contact handler |
| `CONTACT_TO` | Inbox that receives enquiries (comma-separated for more) |
| `CONTACT_FROM` | Verified sender, e.g. `Kuldeep Yadav <hello@yourdomain.com>` |
| `VITE_FORM_ENDPOINT` | Optional hosted relay fallback (FormSubmit/Formspree) |

Resend only accepts a `CONTACT_FROM` on a domain verified in your Resend
dashboard. For a quick test, keep `onboarding@resend.dev` and send to the
address that owns the Resend account.

## How the contact form works

1. The browser does light validation for a good experience.
2. `/api/contact` validates again with Zod — the server is the real gate.
3. A filled honeypot gets a quiet `202`, so bots don’t retry.
4. Requests are rate-limited per IP (best effort on serverless).
5. Resend delivers the enquiry as both plain text and HTML.
6. If the API is missing or unconfigured, the UI falls back to a hosted relay,
   then to a pre-filled email draft. Nothing is silently lost.

## Deploying to Vercel

1. Import the repository into Vercel.
2. Keep the project root at the repository root. `vite.config.ts` builds the UI
   from `frontend/`, and `vercel.json` handles the `/contact` route and the
   `api/contact.ts` function.
3. Add `RESEND_API_KEY`, `CONTACT_TO` and `CONTACT_FROM` under
   **Project Settings → Environment Variables**.
4. Deploy.

The `/contact` route is rewritten to the single-page app, so direct links and
refreshes work.

## Editing the content

Almost everything lives in **`frontend/src/data/content.ts`**:

- `profile` — name, role, location, email, social links
- `projects` — case studies, stack, links and covers
- `heroSkills` — the tools shown in the 3D stack map
- `services`, `process`, `faqs`, `about`

Project covers go in `frontend/public/projects/` and are referenced as
`/projects/your-image.jpg`. Empty links are handled honestly: the site shows a
“Request …” contact action instead of a broken URL.

## About the code

I keep the build small and the decisions written down. There is no CMS, no
component library and no unnecessary dependency — just typed content, a handful
of focused components and a contact endpoint that does its job.

If you’re a client reading this: the same approach goes into your project.
Scope first, a staging link early, and a handover you can actually use.

## Contact

- **Email:** [kuldeepinfo30@gmail.com](mailto:kuldeepinfo30@gmail.com)
- **LinkedIn:** [kuldeep-yadav-159146445](https://www.linkedin.com/in/kuldeep-yadav-159146445/)
- **GitHub:** [kuldeepinfo30-cmyk](https://github.com/kuldeepinfo30-cmyk)
- **Upwork:** [Kuldeep Yadav](https://www.upwork.com/freelancers/~010dd0e933932912d2)
- **Fiverr:** [kuldeepyadav_30](https://www.fiverr.com/kuldeepyadav_30)

---

© 2026 Kuldeep Yadav. This is my personal portfolio — please don’t reuse the
copy, portrait or project work as your own.
