# John Paul R. Abrea — Portfolio

A clean, dark gray personal portfolio for **John Paul R. Abrea**, a third-year BS Information Technology student at Davao Oriental State University with an interest in backend development and data analytics.

The site is a single scrolling page built with plain **HTML, CSS, and JavaScript** — no frameworks, no build step, and no external dependencies.

## Preview

| Desktop | Mobile |
| --- | --- |
| <img src="docs/preview-desktop.png" alt="Desktop preview of the portfolio hero section" width="700"> | <img src="docs/preview-mobile.png" alt="Mobile preview of the portfolio hero section" width="220"> |

## Sections

- **Hero** — introduction, photo, quick facts, and calls to action
- **About** — background, career focus, and current direction
- **Skills** — Java programming, database design and planning, and customer service
- **Education** — academic timeline and Senior High School work immersion
- **Projects** — featured Survey Website project with a live link
- **Contact** — clickable email and phone links

## Features

- Responsive layout for desktop, tablet, and mobile
- Sticky header with active section highlighting
- Accessible mobile navigation (keyboard, `Esc`, outside click)
- Click-to-email and click-to-call contact tiles
- Subtle scroll-reveal animations with `prefers-reduced-motion` support
- Self-hosted fonts (works offline, no third-party requests)
- SEO metadata, Open Graph image, favicon, and structured data
- Content remains visible if JavaScript is disabled

## Project structure

```text
.
├── index.html                  # All page content and metadata
├── assets/
│   ├── css/styles.css          # Design tokens, layout, components, responsive rules
│   ├── js/main.js              # Navigation, scroll reveal, active links
│   ├── fonts/                  # Self-hosted Manrope and Instrument Serif (+ licenses)
│   └── img/
│       ├── portrait.jpg        # Photo sourced from Portfolio.docx
│       ├── favicon.svg         # "JA" monogram favicon
│       └── og-image.png        # Social sharing image (1200 × 630)
├── docs/                       # README preview screenshots
├── Portfolio.docx              # Original portfolio source document
├── .gitignore
└── README.md
```

## View locally

No installation is needed. Either:

1. Open `index.html` directly in a browser, **or**
2. Serve it locally from this folder:

   ```powershell
   python -m http.server 8000
   ```

   Then visit <http://localhost:8000>.

## Publish with GitHub Pages

This project is already initialized as a local Git repository with an initial commit on the `main` branch.

1. On GitHub, go to **New repository**.
2. Name it **`portfolio`**, choose **Public**, and do **not** initialize it with a README, `.gitignore`, or license.
3. Connect this folder to GitHub and push:

   ```powershell
   git remote add origin https://github.com/jpa0708/portfolio.git
   git push -u origin main
   ```

4. In the repository, open **Settings → Pages → Build and deployment**:
   - **Source:** Deploy from a branch
   - **Branch:** `main`
   - **Folder:** `/ (root)`
   - Click **Save**
5. Wait a minute or two. The site will be available at:

   <https://jpa0708.github.io/portfolio/>

For later updates:

```powershell
git add .
git commit -m "Describe your change"
git push
```

GitHub Pages redeploys automatically after every push to `main`.

> **Using a different repository name?** Update the `canonical`, `og:url`, `og:image`, and `twitter:image` URLs near the top of `index.html` to match your GitHub Pages address.

### Optional: Vercel instead

Vercel works too, but is not required. Sign in to [vercel.com](https://vercel.com) with GitHub, choose **Add New → Project**, import the `portfolio` repository, keep the default static settings (no framework preset, no build command), and deploy.

## Editing later

- **Contact details:** update the email and phone tiles inside `#contact` in `index.html`. Remember to change both the visible text and the `mailto:` / `tel:` link values.
- **Project content:** update the `.project-card` block inside `#projects`.
- **Colors and fonts:** change the design tokens at the top of `assets/css/styles.css`.
- **Preview images / social image:** replace files in `docs/` or `assets/img/og-image.png` as needed.

## Credits

- **Fonts:** [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) and [Manrope](https://fonts.google.com/specimen/Manrope), self-hosted under the SIL Open Font License. License texts are included in `assets/fonts/`.
- **Content and photo:** based on `Portfolio.docx` provided by John Paul R. Abrea.
- **Featured project:** [Survey Website](https://websitesurvey-five.vercel.app/) (the live survey is currently closed to new responses).
