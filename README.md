# Faizan Alam · Multidisciplinary Portfolio

Next.js App Router portfolio for AI engineering, data analytics and full-stack development. This upgrade extends the public repository [My-Portfolio-Website-2](https://github.com/faizanalam-1457/My-Portfolio-Website-2) from commit `8a3a1c58e8e93b22ab9215a29e8e33361506bd43`. The existing assistant, contact API, project URLs, blog registry, résumé URL and Vercel architecture are retained.

## Run locally

Use Node.js 22.16 or later.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a production preview, run `npm run build` and then `npm start`. If the development process reaches your system’s file-watcher limit, run `WATCHPACK_POLLING=1000 npm run dev`.

## What’s inside

| Area             | Routes and behavior                                                                                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Career domains   | `/domains` and six detail routes, with role-specific skills, projects, workflows and résumés                                                                        |
| Project library  | `/projects` and ten case studies with search, filters, previews and verified GitHub fork actions                                                                    |
| Analytics Studio | `/analytics-studio` with customer trends, sales management, churn and finance views, drill-through, date filters, accessible source tables and synthetic CSV export |
| AI Lab           | `/lab`, `/lab/computer-vision` and `/lab/algorithms` with retrieval, claim verification, evaluation, embeddings, vision, speech and sorting experiments             |
| Skills           | `/skills` with a zoomable domain constellation and a searchable, keyboard-accessible technology list                                                                |
| Recruitment      | `/resume` with three PDF variants and `/recruiter?role=data-analyst` with eight shareable, printable views                                                          |
| Developer tools  | `/terminal`, GitHub activity on the homepage and the global command palette via Ctrl+K or Cmd+K                                                                     |
| Journal          | `/blog` with MDX setup, category and search controls, and a registry for owner-approved posts                                                                       |

The hero loads its React Three Fiber scene on a suitable desktop GPU and pauses off screen. An existing optimized image and lightweight geometry provide the mobile, reduced-motion and no-WebGL experience. Use the command palette to choose Full, Balanced or Minimal motion. System reduced motion takes precedence. The domains, project cards, and simulations remain accessible in Minimal mode.

## Configure integrations

| Environment variable             | Usage                                                                                                                                         |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | Server-side Gemini configuration. Set a model available to your project. Leave blank for curated, role-aware FAQ responses with source links. |
| `RESEND_API_KEY`, `CONTACT_FROM` | Enable email delivery using a sending address verified in Resend. Form messages are sent to the email in `lib/content.ts`.                    |
| `GITHUB_TOKEN`                   | Optional server-side token for API limits. Anonymous GitHub access is available without a token. Public responses are cached for 15 minutes.  |
| `VERCEL_ANALYTICS_ENABLED`       | Set to `1` after turning on Web Analytics in the Vercel project. Defaults to off.                                                             |

Use `.env.local` locally and Vercel Environment Variables on the host. Keep credentials server-side. The contact and assistant routes validate JSON, enforce payload limits and apply per-instance rate limits. For a production quota across instances, configure a shared rate limiter at the hosting layer.

## Content and publishing

- Edit identity and availability in `lib/content.ts`, domains in `lib/domains.ts`, case studies in `lib/projects.ts`, and verified repositories and setup notes in `lib/repositories.ts`.
- `lib/resumes.ts` maps each variant to a web-safe file in `public/resumes/`. All three PDFs use the named source files with phone information removed from the public copies. The source PDFs retain their respective academic values. Review the bundled versions before publishing or replace them with approved public-safe copies. The original files and local checkout remain untouched.
- The source résumés give both 76% and 76.8% for Class XII, so the site does not publish a definitive percentage in profile text. The 200+ DSA count is identified as résumé-reported. There is no inferred CGPA.
- Sales Performance Dashboard is recorded as pending confirmation of a distinct implementation. The Sales Management case study represents the verified public report. The résumé’s MediaPipe/EAR drowsiness workflow and the public YOLOv5 notebook are identified separately.
- Expense Tracker, Hand Gesture Web Controller and PDF to Audiobook are résumé-supported case studies with no verified public repository. The project library omits fork actions for them. Public GitHub access alone does not establish a license.
- Analytics Studio uses deterministic synthetic datasets. The screenshots on the sales and churn case studies come from the linked repositories. The Customer Trends repository labels its own preview a mockup. The finance demo contains no bank statements. Webcam demos are represented by local landmark simulations; camera access is disabled.
- Add an approved portrait to `public/` and configure its path in `lib/content.ts`. Add approved MDX posts following `content/posts/README.md`. Planned topics do not appear as published posts.

## Deploy to Vercel

1. Use this source tree in your portfolio repository and keep the npm lockfile.
2. Import the repository in Vercel or connect it to the existing Vercel project. Select the Next.js preset.
3. Set optional environment variables, then create a Preview deployment and verify the résumé downloads, navigation and contact behavior. Test live Gemini or email only after providing credentials.
4. Review the public PDF versions and repository links, then promote the deployment when ready. Configure the intended domain in Vercel. Update `profile.site` if the production URL differs from `www.faizanalam.me`.

[Vercel Next.js deployment](https://vercel.com/docs/frameworks/full-stack/nextjs)

## Verification

```bash
npm run format:check
npm run lint
npm run check
npm test
npm run build
npx playwright install chromium
npm run e2e
```

The browser suite covers project filtering and forking, keyboard search, role-based recruiter views, PDF downloads, assistant citations, contact validation, lab controls, analytics CSV export, and axe checks. Leave Gemini and Resend settings blank for the credential-free test suite. Set `PORTFOLIO_TEST_PORT` to use a different local preview port. The GitHub Actions workflow runs the same checks on pushes and pull requests.
