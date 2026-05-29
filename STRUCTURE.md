# Website Structure & Tech Overview

> Personal academic portfolio of Gabriel Fiastre, served at **https://www.gabriel.fiastre.fr**.
> Built with **Gatsby 5 / React 18**, deployed to GitHub Pages.

---

## 1. Tech stack

| Concern | Tool |
|---|---|
| Framework | [Gatsby](https://www.gatsbyjs.com/) `^5.0.1` (React `^18.2.0`) |
| Language | JavaScript + TypeScript (theme internals are `.tsx`) |
| Styling | CSS Modules (`*.module.css`) + global CSS in the theme |
| Content | Markdown (`gatsby-transformer-remark`) + JSON (`gatsby-transformer-json`), sourced from `./content` |
| Images | `gatsby-plugin-image` / `gatsby-plugin-sharp` (WebP, blur-up) |
| Fonts | `@fontsource/roboto` |
| PWA / offline | `gatsby-plugin-manifest`, `gatsby-plugin-offline` |
| Analytics | StatCounter (project `13176645`, configured in `gatsby-config.js`); Plausible + GDPR-cookies plugins present but not actively configured |
| SEO | `gatsby-plugin-react-helmet`, `gatsby-plugin-sitemap`, `gatsby-plugin-robots-txt` |
| Code highlight | `prismjs` + `gatsby-remark-prismjs` |
| Deploy | `gh-pages` → pushes `public/` to the `deployment` branch (`npm run deploy`) |

### Common commands
```bash
npm run develop   # local dev server (hot reload)
npm run build     # production build → public/
npm run serve     # serve the built site locally
npm run clean     # gatsby clean (clears .cache + public)
npm run deploy    # gatsby build && gh-pages -d public -b deployment
```

---

## 2. Top-level layout

```
.
├── gatsby-config.js          # Loads the local theme plugin + site options (siteUrl, manifest, statcounter)
├── package.json              # Deps + scripts
├── src/
│   └── pages/
│       ├── index.js          # THE HOME PAGE (assembles sections)
│       └── test.js           # scratch/experiment page
├── content/                  # All site CONTENT (data, copy, images) — edit here for text changes
├── static/                   # Files copied verbatim to site root at build — holds the two static project pages
├── plugins/
│   └── gatsby-theme-portfolio-minimal/   # Vendored theme (the actual components/sections live here)
├── public/                   # Build output (gitignored)
└── .cache/                   # Gatsby cache (gitignored)
```

The site is based on the **Portfolio Minimal** Gatsby theme, but the theme is *vendored* into `plugins/gatsby-theme-portfolio-minimal/` — so it can be edited directly rather than consumed from npm.

---

## 3. The three pages

### a) Home page — `www.gabriel.fiastre.fr/`
- Defined in **`src/pages/index.js`**.
- Composes sections imported from the theme plugin:
  `HeroSection → AboutSection → NewsSection → ResearchSection → TeachingSection`.
- Section **content** comes from `content/sections/<name>/`:
  - `hero/hero.json`, `about/about.md`, `news/news.json`, `research/research.md` (currently just *"Coming soon…"*), `teaching/teaching.md`, plus `interests/`, `contact/`, `projects/`, `legal/` (defined but not all mounted on the home page).
- Site-wide config (nav header links, CTA "Resume" button → `/resume.pdf`, footer, social links, dark-mode toggles) lives in **`content/settings.json`**.
- Section **components/markup/styles** live in `plugins/gatsby-theme-portfolio-minimal/src/sections/<Name>/`.

### b) MaskCaptioner static page — `/maskcaptioner/`  *(legacy — to be removed)*
- Pure static academic project page (Nerfies/academic-page-template style: Bulma CSS + carousel/slider JS).
- Lives at **`static/maskcaptioner/`** (`index.html` + `static/{css,js,images,videos,pdfs}`).
- Gatsby copies `static/*` verbatim into `public/`, so it ends up at `/maskcaptioner/`. **Not** part of the React/Gatsby component tree.

### c) CaptionFormer static page — `/captionformer/`  *(the new version replacing MaskCaptioner)*
- Same kind of standalone static page, in **`static/captionformer/`**.
- This is the in-progress update. Once finished, the plan is to delete `static/maskcaptioner/`.

> Note: videos and PDFs under `static/{maskcaptioner,captionformer}/static/{videos,pdfs}/` are **gitignored** (see `.gitignore`) — they are not tracked in git and must be present locally / on the deploy branch separately.

---

## 4. Diagnosis / things to be aware of

1. **CaptionFormer `og:url` still points to `/maskcaptioner/`.** In `static/captionformer/index.html` the Open Graph `og:url` (and likely canonical/Twitter tags) reads `https://www.gabriel.fiastre.fr/maskcaptioner/`. Should be `/captionformer/`. There are also several leftover `<!-- TODO: ... -->` template comments to clean up.
2. **No link from the home page to the project pages.** The Research section is just "Coming soon…" — `/maskcaptioner/` and `/captionformer/` are not linked anywhere in `content/` or the nav. When CaptionFormer is ready you'll likely want to link it from Research/News.
3. **Gitignored media.** Because `videos/` and `pdfs/` are gitignored for both project pages, a fresh clone/CI build won't have them. Keep that in mind for deploys.
4. **Two near-duplicate 70 MB asset trees** (`maskcaptioner` + `captionformer`) currently coexist — expected during the transition; remove maskcaptioner when done.
5. **Cutover checklist (for when CaptionFormer is final):**
   - Fix `og:url`/canonical/Twitter URLs in `static/captionformer/index.html`.
   - Decide on a redirect from `/maskcaptioner/` → `/captionformer/` (or keep both).
   - Add a link to `/captionformer/` from the home page (Research/News).
   - Delete `static/maskcaptioner/` and rebuild/redeploy.

---

## 5. Where to edit what (quick reference)

| I want to change… | Edit… |
|---|---|
| Home page text (about, news, hero) | `content/sections/<name>/*.{md,json}` |
| Nav links, footer, social, CTA button | `content/settings.json` |
| Which sections appear on the home page | `src/pages/index.js` |
| Section layout/markup/styling | `plugins/gatsby-theme-portfolio-minimal/src/sections/<Name>/` |
| Resume PDF | `static/resume.pdf` |
| MaskCaptioner / CaptionFormer pages | `static/<name>/index.html` + its `static/` assets |
| Site URL, manifest, analytics | `gatsby-config.js` |
