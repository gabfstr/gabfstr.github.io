# Dev environment setup (for reproducing this site on another machine)

This project is a **Gatsby 5** site. The setup is version-sensitive (Gatsby + the
native `sharp` image library are picky about Node versions), so reproduce the
**exact** versions below rather than installing "latest".

## Known-good versions (from the machine where it currently works)

| Tool     | Version  |
|----------|----------|
| Node.js  | 20.9.0   |
| npm      | 10.1.0   |
| gatsby   | 5.13.1   |
| sharp    | 0.32.6   |

> Node 18.x also satisfies `engines` (`>=18`), but **20.9.0 is the proven one** —
> use it to avoid surprises. Do NOT use Node 21+ (Gatsby 5.13 + sharp 0.32 are
> not reliable there).

---

## Step-by-step (do this on the other Mac)

### 1. Install the right Node version
Use [nvm](https://github.com/nvm-sh/nvm) so you don't disturb the system Node:
```bash
# install nvm if needed:
#   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
nvm install 20.9.0
nvm use 20.9.0
node -v   # should print v20.9.0
npm -v    # should print 10.1.0 (or close)
```
A `.nvmrc` file is committed, so `nvm use` (no version) will pick 20.9.0 automatically.

### 2. Clone / pull the repo
```bash
git clone <repo-url>   # or: git pull  if already cloned
cd gabfstr.github.io
```

### 3. Install dependencies — EXACT reproduction
Because `package-lock.json` is now committed, this installs the identical
dependency tree that works here:
```bash
npm ci
```
> Use `npm ci`, **not** `npm install`. `npm ci` installs strictly from the
> lockfile (reproducible). `npm install` may bump versions and reintroduce the
> instability. Only run `npm install` if you intend to change dependencies.

If `npm ci` fails on the native `sharp` build, force a clean rebuild:
```bash
rm -rf node_modules
npm ci
npm rebuild sharp
```

### 4. (Optional) Gatsby CLI globally
Not required — `npx gatsby` / the npm scripts work without it. If you want the
global CLI to match: `npm install -g gatsby-cli@5.13.1`.

---

## Running the site

```bash
npm run develop   # dev server at http://localhost:8000  (HOME PAGE only)
npm run build     # production build into public/
npm run serve     # serve the built site at http://localhost:9000
npm run clean     # gatsby clean — wipes .cache/ and public/ (run when things act weird)
```

### IMPORTANT — previewing the static project pages
The `/captionformer/` and `/maskcaptioner/` pages are **standalone static HTML**
in `static/`, NOT Gatsby-rendered pages. The `gatsby develop` server does NOT
serve them (it 404s on `/captionformer/`, though it does serve their images).

To preview those pages, use one of:
- **Quickest:** open the file directly in a browser — all asset paths are
  relative, so it renders exactly as deployed:
  `open static/captionformer/index.html`
- **Production-accurate URL:** `npm run build && npm run serve`, then visit
  `http://localhost:9000/captionformer/`

`gatsby develop` is only useful for the **home page** (`localhost:8000`).

---

## Deploying

```bash
npm run clean && npm run deploy
```
`npm run deploy` = `gatsby build && gh-pages -d public -b deployment` — it builds
into `public/` and pushes that to the `deployment` branch (which GitHub Pages
serves). Always `clean` first to avoid stale-cache build issues.

---

## If things break (this setup is finicky)

```bash
nvm use                 # make sure you're on Node 20.9.0
npm run clean           # clear Gatsby cache
rm -rf node_modules .cache public
npm ci                  # reinstall from lockfile
npm rebuild sharp       # fix the native image lib if image errors appear
```

Most breakage is one of: wrong Node version, a stale `.cache/`, or a broken
`sharp` native build. The three commands above (right Node, clean cache, rebuild
sharp) fix the vast majority of issues.
