# Developer Portfolio — Eliot Cuduco

A fast, responsive personal portfolio built with semantic HTML5, modular CSS3, vanilla ES6+ JavaScript, Jest unit testing, and a lightweight `esbuild` production pipeline. Engineered from day one for sub-second load times, clean separation of concerns, and WCAG accessibility compliance.

## Live Demo

- **Live Site (Netlify):** [https://eliotcuduco.netlify.app](https://eliotcuduco.netlify.app)
- **GitHub Repository:** [https://github.com/cuduco19/portfolio](https://github.com/cuduco19/portfolio)

---

## 🚀 Featured Projects

| Project | Stack & Architecture | Live App | API / Docs | Source |
| :--- | :--- | :--- | :--- | :--- |
| **Multi-User Full-Stack To-Do List** | C# / ASP.NET Core 9, Neon PostgreSQL, JWT + BCrypt, Keyed DOM Reconciliation, xUnit | [Netlify](https://evancru-todo-list.netlify.app) | [Scalar API](https://todo-7jq1.onrender.com/scalar/v1) | [GitHub](https://github.com/cuduco19/todo) |
| **Full-Stack Random Quote Generator** | C# / ASP.NET Core 9, Normalized 3-Table PostgreSQL, IP Rate Limiting, xUnit & Jest | [Netlify](https://evancru-random-quote-generator.netlify.app) | [Swagger UI](https://quotes-api-pwr8.onrender.com/swagger) | [GitHub](https://github.com/cuduco19/random-quote-generator) |
| **Serverless Weather Forecast App** | Netlify Edge/Serverless Proxy, 10-Min TTL Cache, Rate Limiter, ES6+, `node:test` | [Netlify](https://evancru-weather-app.netlify.app) | — | [GitHub](https://github.com/cuduco19/weather-app) |
| **EvanCru Studio SaaS Landing Page** | Semantic HTML5, WCAG AA, ARIA Workflow Tabs, Pricing Switcher, Jest & `esbuild` | [Netlify](https://evancru-studio-landing.netlify.app) | — | [GitHub](https://github.com/cuduco19/landing) |

---

## 🏗️ Architecture & Project Structure

The codebase separates human-readable modular source files (`styles/`, `scripts/`, `tests/`) from build artifacts (`dist/` built automatically on Netlify):

```text
portfolio/
├── .github/
│   └── workflows/
│       └── ci.yml                 # GitHub Actions CI (Jest tests + esbuild production build)
├── index.html                     # Semantic HTML5 entry point & SEO metadata
├── package.json                   # esbuild & Jest configuration
├── _headers                       # Netlify security & caching headers
├── README.md                      # Project documentation & architectural decisions
├── styles/                        # Modular CSS source architecture
│   ├── main.css                   # CSS entry point (@import cascade orchestrator)
│   ├── variables.css              # Design tokens (colors, spacing scale, typography, dark mode)
│   ├── base.css                   # Global resets, box-sizing, & base typography
│   ├── layout.css                 # Structural containers, responsive CSS Grid, & breakpoints
│   └── components.css             # Reusable UI (cards, project filters, badges, lightbox, form)
├── scripts/                       # Modular ES6 JavaScript source
│   ├── main.js                    # Application orchestrator
│   ├── navigation.js              # Smooth anchor scrolling & dynamic copyright year
│   ├── theme.js                   # Dark/light theme toggle & persistence
│   ├── projects-filter.js         # Accessible category filtering & live count announcements
│   ├── form.js                    # Contact form handling & ARIA live status feedback
│   └── lightbox.js                # Accessible project screenshot zoom modal & scroll-lock
├── tests/                         # Automated unit test suite
│   └── portfolio.test.js          # Jest + jsdom unit tests for interactive modules
└── assets/                        # Static media & PWA icon suite
    ├── icons/
    │   ├── apple-touch-icon.png
    │   ├── favicon-96x96.png
    │   ├── favicon.ico
    │   ├── favicon.svg
    │   ├── site.webmanifest
    │   ├── web-app-manifest-192x192.png
    │   └── web-app-manifest-512x512.png
    └── images/
        ├── background-2-desktop.webp  # Desktop hero/footer atmospheric background
        ├── background-2-mobile.webp   # Mobile-optimized background variant
        ├── profile.webp               # Author portrait headshot
        ├── lighthouse-audit.webp      # Google Lighthouse score report
        ├── todo-list.webp             # Multi-User Full-Stack To-Do List preview
        ├── quote-generator.webp       # Full-Stack Random Quote Generator preview
        ├── weather-app.webp           # Serverless Weather Forecast App preview
        └── landing-page.webp          # EvanCru Studio SaaS landing page preview
```

---

## 🧠 Key Architectural Decisions

* **Zero-Framework Core + Lightweight Bundling (`esbuild`):** Uses vanilla HTML, CSS, and ES6 modules for development clarity, paired with `esbuild` to bundle and minify CSS `@import`s and JS modules into single production files (`dist/styles/main.min.css` and `dist/scripts/main.min.js`) with zero runtime framework overhead.
* **Token-Driven Design System (`variables.css`):** Centralizes colors, spacing, shadows, and typography in CSS Custom Properties with light/dark theme switching (`theme.js` + `prefers-color-scheme`).
* **ES Module Separation (`scripts/`):** Isolates DOM behaviors (`navigation`, `theme`, `projects-filter`, `lightbox`, `form`) into single-responsibility modules orchestrated by `main.js`.
* **Automated Testing & CI (`Jest` + GitHub Actions):** Validates interactive UI filtering and ARIA states via Jest + `jsdom` alongside automated `esbuild` production builds on every push and pull request.
* **Accessibility by Default (a11y):** Implements semantic landmarks, keyboard navigation (`Escape` key modal dismissal), background scroll-locking, `aria-pressed` filter controls, and `role="status"` / `aria-live="polite"` announcements for dynamic feedback.

---

## 🛠️ Build & Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Automated Unit Tests
```bash
npm test
```

### 3. Build Production Bundles (`dist/`)
Generate the minified `dist/` bundles locally before previewing:
```bash
npm run build
```

### 4. Run Locally
Serve the project using a local HTTP server:
```bash
# Option 1: Using VS Code Live Server extension
# Right-click index.html -> "Open with Live Server"

# Option 2: Using Python's built-in HTTP server
python3 -m http.server 8000

# Option 3: Using Node.js (npx)
npx serve .
```

---

## 📊 Performance & Quality Standards

Audited on the live Netlify production deployment via Google Lighthouse:

* **Performance:** 99 *(Bundled & minified CSS/JS via `esbuild`, WebP assets, deferred script execution)*
* **Accessibility:** 100 *(WCAG AA/AAA high-contrast tokens, semantic landmarks, ARIA live regions)*
* **Best Practices:** 100 *(Secure HTTPS delivery, modern image formats, clean console)*
* **SEO:** 100 *(Semantic HTML5 structure, descriptive metadata, mobile-friendly viewport)*

![Google Lighthouse Audit Score](assets/images/lighthouse-audit.webp)

---

## Author

* **Eliot Cuduco - EvanCru:** [cuduco_19@hotmail.com](mailto:cuduco_19@hotmail.com)
* **LinkedIn:** [linkedin.com/in/eliotcuduco](https://www.linkedin.com/in/eliotcuduco)