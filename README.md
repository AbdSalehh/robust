# PT Haluan Rekadaya Konsultindo: Company Profile

Company profile site for **PT Haluan Rekadaya Konsultindo (HRK)**, part of PT Penta Sinergi Grup, consultant and developer of the **Robust Ecosystem** (RobustApp ERP, Robust-AI, Robust Mobile)

Astro 7 (SSR, Node adapter), React 19 for dialogs, Tailwind CSS v4, Feature-Sliced Design. Motion and Lenis handle scroll reveals and smooth scrolling.

The visual direction and its reasoning are in [DESIGN.md](DESIGN.md); the owner's references are `docs/landing1.webp`, `docs/landing2.webp`, and `docs/robust.jpg`. Content comes from the official deck in `docs/company-profile-*.pdf`.

## Pages

| Route                             | Content                                                                                                                                                                                             |
| :-------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                               | Photo hero, intro with figures, client logos, selling points, industries, Robust Ecosystem, platform overview, delivery approach, team band, client quotes, latest articles, contact                |
| `/products`                       | Framed spec-sheet layout: hero with on-page tabs and screenshot, proof row, module map (`#modules`), Robust Mobile and consulting (`#mobile`), Robust-AI (`#robust-ai`), comparison (`#comparison`) |
| `/about`                          | Profile, service layers, client quotes, industries                                                                                                                                                  |
| `/organization`                   | Leadership, four functions with headcount, Penta Sinergi Grup                                                                                                                                       |
| `/news`                           | Articles from the robustapp.co.id RSS feed (15-minute cache, local fallback)                                                                                                                        |
| `/careers`                        | Openings from the backend `/api/v1/careers`                                                                                                                                                         |
| `/compro/[slug]/download/[token]` | Company profile download through an emailed token link                                                                                                                                              |

The old Indonesian routes (`/produk`, `/tentang-kami`, `/kabar-robust`, `/karier`) redirect to the English ones in `astro.config.mjs`.

## Editing content

| Content                                                         | File                              |
| :-------------------------------------------------------------- | :-------------------------------- |
| Address, phone, email, hours, social links, navigation          | `shared/config/site.ts`           |
| Company stats, selling points, clients, quotes, group companies | `entities/company/model.ts`       |
| Leadership and functions                                        | `entities/organization/model.ts`  |
| Modules, ecosystem products, Robust-AI, comparison table        | `entities/product/model.ts`       |
| Fallback articles                                               | `entities/news/model.ts`          |
| Colors and fonts                                                | `styles/main.css` (see DESIGN.md) |

Leadership names are still empty and render as "Name to be announced" until filled in.

## Dialog triggers

- `data-open-contact-dialog`: contact form
- `data-open-company-profile-dialog`: company profile download form
- `data-external-link` on `<a>`: confirmation before leaving the site

## Motion

- `data-reveal`: fade and rise once when the element enters the viewport
- `data-stagger`: the same, applied to each child in sequence
- Both are skipped under `prefers-reduced-motion`, and content stays visible without JavaScript.

## Environment

Copy `.env.example` to `.env`. Key variables: `API_URL`, `BACKEND_API_KEY`, `PUBLIC_SITE_URL` (production: `https://haluancorp.com`), `NEWS_FEED_URL`, reCAPTCHA keys, `DOWNLOAD_TOKEN_SECRET`, and `SMTP_*`.

## Running

```bash
npm install
npm run dev
npm run build
```

Requires Node.js 22.12 or newer.
