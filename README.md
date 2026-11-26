# Faizan Alam · AI engineering portfolio

A Next.js App Router site with three project case studies, five interactive AI Lab simulations, a source-linked portfolio assistant, a résumé center, and a printable recruiter profile. The package is ready to import into a Vercel project.

## Run locally

Use Node.js 22.16 or newer.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open [localhost:3000](http://localhost:3000). A production build can be previewed with `npm run build` followed by `npm start`. On systems where Webpack reports too many file watchers, run `WATCHPACK_POLLING=1000 npm run dev`.

## Integrations

| Variables                        | Purpose                                                                                                                                                                     |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | Enable streamed replies using your Gemini key and a model available to your project. Leave blank to use the labeled local FAQ.                                              |
| `RESEND_API_KEY`, `CONTACT_FROM` | Enable contact delivery. Use a sending address on a domain verified in Resend, such as `Portfolio <contact@example.com>`. Delivery goes to the address in `lib/content.ts`. |
| `GITHUB_TOKEN`                   | Optionally raise GitHub API limits with a server-side token. Repository data and public activity are cached for 15 minutes.                                                 |
| `VERCEL_ANALYTICS_ENABLED`       | Set to `1` after enabling Web Analytics in your Vercel project. The default is off.                                                                                         |

Place secrets in `.env.local` for local use and Vercel Environment Variables for hosting. The FAQ and simulations run without third-party credentials. The contact form confirms success after Resend returns an acceptance ID. The contact and assistant routes use bounded payloads, validation and request limits. On Vercel the in-memory limiter is per instance. For a deployment that needs a shared quota across instances, place the routes behind a shared rate limiter.

## Edit the profile

- Change the profile, canonical domain, résumé path, contact details, roles, project text, skills and availability in `lib/content.ts`. Availability defaults to blank. Only set it after confirming the displayed wording.
- The public `public/resume.pdf` preserves the supplied PDF’s layout and links. The phone number was removed from the PDF text and any phone link was removed. Before replacing the public PDF, check that it exposes only the information you want to publish. The site's optional phone field is off by default.
- Add an owner-provided photo to `public/` and set `profile.portrait` to its path. The existing portrait area uses the FA monogram until a photo is configured.
- The Drowsiness Detection case study follows the résumé’s MediaPipe and Eye Aspect Ratio description and labels the separate YOLOv5 implementation documented by the linked repository.
- The lab and project visualizations use educational examples, fictional policy text, and illustrative figures. The site claims no measured benchmark performance.
- For a research note, follow `content/posts/README.md` and register an owner-approved MDX post. The initial release lists planned topics and has an empty publication registry.

## Deploy to Vercel

1. Put the contents of this directory in a Git repository, including the lockfile and the public assets.
2. Import the repository in the Vercel dashboard and use the Next.js preset. For a nested repository directory, set Root Directory to that directory.
3. Add whichever integration variables you want to enable. Deploy a preview and verify the FAQ or Gemini stream, the résumé, and contact delivery.
4. Add `www.faizanalam.me` under Project Settings → Domains and apply the DNS records Vercel assigns. If you use a different production domain, update `profile.site` before the production deployment so canonical links, sitemap and social metadata match.

[Vercel Next.js deployment](https://vercel.com/docs/frameworks/full-stack/nextjs) · [Resend setup](https://resend.com/docs/send-with-nodejs) · [Gemini API](https://ai.google.dev/gemini-api/docs)

## Checks

```sh
npm run format:check
npm run lint
npm run check
npm test
npm run build
npx playwright install chromium
npm run e2e
```

The Playwright suite uses a production build, the unconfigured FAQ and contact defaults, and Chromium. It includes an axe scan on the homepage and on the lab. For the credential-free suite, leave the Gemini and Resend settings blank.

## Artwork

`public/neural-knot.webp` was created with the built-in imagegen tool. The prompt requested a centered, volumetric indigo torus knot braided from violet and cyan fiber-optic filaments, with a dark navy-black background and no text. `public/og.png` reuses the same artwork for social previews. The project workflow illustrations are built in HTML and CSS.
