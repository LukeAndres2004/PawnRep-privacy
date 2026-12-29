# Pawn Rep — Privacy & Legal Website

A static, dependency-free website for **Pawn Rep**, the chess opening repertoire
trainer. It contains the privacy policy, placeholder terms of service, account
deletion instructions, and a contact page.

No build step, no frameworks, no trackers, no cookies. Just HTML, one CSS file,
and one small progressive-enhancement script.

## Pages

| Route              | File                          | Purpose                                        |
| ------------------ | ----------------------------- | ---------------------------------------------- |
| `/`                | `index.html`                  | Landing page linking to every legal page       |
| `/privacy/`        | `privacy/index.html`          | Full 15-section Privacy Policy                 |
| `/terms/`          | `terms/index.html`            | Placeholder Terms of Service                   |
| `/delete-account/` | `delete-account/index.html`   | In-app + email account deletion instructions   |
| `/contact/`        | `contact/index.html`          | Support contact card                           |
| —                  | `assets/css/styles.css`       | Design system (tokens, layout, components)     |
| —                  | `assets/js/main.js`           | TOC highlighting, back-to-top, mobile TOC      |
| —                  | `assets/img/logo.png`         | Master logo artwork (1024×1024 PNG)            |
| —                  | `assets/img/logo-mark.png`    | Header/footer brand mark (transparent, white)  |
| —                  | `assets/img/favicon-32.png`   | Browser tab icon                               |
| —                  | `assets/img/apple-touch-icon.png` | iOS home-screen icon                       |
| —                  | `robots.txt`, `sitemap.xml`   | Crawler hints                                  |

Every route is a directory with an `index.html`, so links work on any static
host (GitHub Pages, Netlify, Vercel, Cloudflare Pages, S3) without rewrite
rules.

## Design system

| Token         | Value     | Use                                  |
| ------------- | --------- | ------------------------------------ |
| `--bg`        | `#111318` | Page background                      |
| `--surface`   | `#1B1E25` | Cards, TOC, pills                    |
| `--surface-2` | `#232733` | Callouts, inset surfaces, table head |
| `--border`    | `#2B303D` | Hairline borders                     |
| `--text`      | `#F4F6FB` | Headings                             |
| `--text-body` | `#D5DAE5` | Body copy                            |
| `--muted`     | `#8A93A6` | Secondary text                       |
| `--accent`    | `#6B8AFD` | Links, focus rings, buttons          |
| `--success`   | `#4ADE80` | Status dot                           |
| `--warning`   | `#FBBF24` | Warning callouts                     |
| `--danger`    | `#F87171` | Destructive callouts                 |

Typography is Inter when installed, otherwise the native system sans-serif
stack. No webfont is downloaded, so there are no third-party requests.

## Local preview

Any static server works:

```bash
# Python
python -m http.server 8080

# Node
npx serve .
```

Then open <http://localhost:8080/>. Opening `index.html` directly from disk also
works, but a server is recommended so extension-less routes behave the same as
production.

## Deploy to GitHub Pages

The site is plain static files, so GitHub Pages works as-is:

1. Push this repository to
   <https://github.com/LukeAndres2004/PawnRep-privacy>.
2. In the repo, open **Settings → Pages**.
3. Set **Source** to *Deploy from a branch*, choose `main` and `/ (root)`, then
   **Save**.
4. Pages serves the site at
   <https://lukeandres2004.github.io/PawnRep-privacy/>.

All links are relative, so the site works from a project subpath without
changes. The absolute URLs in `og:url`, `sitemap.xml`, and `robots.txt` point at
`https://pawnrep.app`: either add a `CNAME` file containing `pawnrep.app` when
the domain is connected, or replace them with the Pages URL above.

## Accessibility

- Semantic landmarks: `header`, `nav`, `main`, `section`, `footer`.
- Skip link as the first focusable element.
- Every section heading has a stable `id`; every section is labelled with
  `aria-labelledby`.
- Visible `:focus-visible` rings in the accent colour.
- `aria-current="page"` on the active nav item and the active TOC entry.
- `prefers-reduced-motion` disables smooth scrolling and transitions.
- Print stylesheet strips chrome and prints the policy in black on white.

## Before publishing

- [ ] Replace `support@pawnrep.app` with the real support address (search every
      HTML file).
- [ ] Confirm the Appwrite region and name it in §5 if you want to be specific.
- [ ] If analytics, crash reporting, push notifications, or subscriptions are
      added later, update §2 (Information We Collect) and §5 (Where Data Is
      Stored).
- [ ] Replace the placeholder Terms of Service with final, reviewed terms.
- [ ] Confirm the in-app path in §8 matches the shipped settings navigation
      (`Profile → Settings → Account → Delete account`).
- [ ] Update the `Last updated` date in every page hero and the footer year.
- [ ] Update `lastmod` in `sitemap.xml`.
- [ ] Update the `https://pawnrep.app` URLs in `og:url`, `sitemap.xml`, and
      `robots.txt` if the domain changes.
- [ ] Add real social preview images if you want rich link unfurls.

## Notes

- The site is intentionally tracker-free: no analytics, no cookie banner, no
  external fonts or scripts.
- The table of contents is duplicated (desktop sidebar + mobile accordion) so
  the layout works without JavaScript; `main.js` only adds active-section
  highlighting.
- `main.js` is fully optional — with JavaScript disabled, the policy, TOC links,
  and smooth-scrolling anchors still work.
