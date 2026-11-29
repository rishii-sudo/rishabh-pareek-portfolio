# Rishabh Pareek — Cybersecurity Portfolio

A personal cybersecurity and software engineering portfolio built with **SvelteKit 2**, **Svelte 5**, **TypeScript**, **SCSS**, **GSAP**, and **Zod**, configured for deployment on **Vercel**.

---

## 1. Project Overview

This repository contains the source code, structured portfolio data, static assets, unit tests, and Playwright end-to-end tests for Rishabh Pareek's personal portfolio. It presents verified academic background, hands-on security practice, technical capabilities, project case studies, security research notes, a downloadable CV, and a multi-path contact workflow.

---

## 2. Key Features

- **Hero & Direct CV Access:** Minimalist editorial hero featuring a transparent Bitmoji portrait (`/images/profile-portrait.png`), quick links, and a direct local PDF CV download (`/Rishabh-Pareek-CV.pdf`) positioned immediately below Technical Arsenal.
- **Editorial Technical Arsenal:** Four hairline-separated capability rows (`01`–`04`) organizing 26 tools, methodologies, languages, and platforms (`Offensive Security`, `Security Tools`, `Development`, `Platforms`) with custom SVG icons and GSAP ScrollTrigger choreography.
- **Projects & Interactive Case Studies:** Six project entries with an accessible Case Study modal supporting `Escape` dismissal, keyboard focus trapping, focus restoration, and scrollbar width compensation.
- **Experience, Credentials & Learning Profiles:** Scroll-scrubbed curved SVG experience timeline, categorized certifications/training distinguishing exam certifications from platform path certificates and coursework, and links to public security profiles.
- **Filterable Security Research Log:** Category tabs (`All`, `Tooling`, `Mobile Forensics`, `Lab Note`) with expandable technical and scope notes.
- **Contact Form with Multi-Layer Fallback:** Client-side and server-side Zod validation, hidden honeypot field (`website`), required privacy consent, duplicate-submission prevention, browser-side FormSubmit AJAX delivery, optional SendGrid server fallback, and `mailto:` client fallback.
- **SEO & Accessibility:** Open Graph and Twitter Card metadata, `robots.txt`, `sitemap.xml`, `prefers-reduced-motion` support across GSAP and CSS transitions, `>= 44px` interactive touch targets, and `:focus-visible` keyboard outlines.

---

## 3. Technology Stack

| Layer | Technology | Version / Notes |
| :--- | :--- | :--- |
| Framework | SvelteKit | `^2.17.3` |
| UI Runtime | Svelte (Runes) | `^5.20.2` |
| Language | TypeScript | `^5.7.3` |
| Styling | SCSS (`sass`) + CSS Custom Properties | `^1.85.0` |
| Typography | `@fontsource/inter` + local `type-writer.ttf` | `^5.3.0` |
| Motion | GSAP + `ScrollTrigger` | `^3.12.7` |
| Validation | Zod | `^3.24.2` |
| Unit Testing | Vitest | `^3.0.5` |
| E2E Testing | Playwright (`channel: 'chrome'`) | `^1.50.1` |
| Build & Adapter | Vite `^6.1.1` + `@sveltejs/adapter-vercel` | `^5.6.3` |
| Node.js Engine | `engines.node` (`package.json`) / Vercel adapter runtime (`svelte.config.js`) | `24.x` / `nodejs22.x` |

---

## 4. Application Architecture

The application separates structured content (`src/lib/data/`), reusable section components (`src/lib/components/`), validation/delivery utilities (`src/lib/util/`, `src/lib/server/`), and SvelteKit routes (`src/routes/`).

```mermaid
flowchart TB
    Browser["Browser / Client"]

    subgraph SvelteKit["SvelteKit 2 Application"]
        Layout["src/routes/+layout.svelte\n(Inter Fonts, NavBar, Socials Sidebar)"]
        HomePage["src/routes/+page.svelte\n(Main Portfolio & Head Metadata)"]
        PrivacyPage["src/routes/privacy-policy/+page.svelte\n(Privacy Policy)"]
        PageAction["src/routes/+page.server.ts\n(Form Action for Non-JS / Fallback)"]
    end

    subgraph Sections["UI Components (src/lib/components/)"]
        Nav["nav-bar.svelte & socials.svelte"]
        Hero["hero.section.svelte"]
        Skills["skills.section.svelte & skill-icon.svelte"]
        Work["work.section.svelte & project-modal.svelte"]
        Exp["experience, certifications & learning-profiles"]
        Log["research-log.section.svelte"]
        Contact["contact-me.section.svelte & form-field.svelte"]
        Footer["footer.svelte"]
    end

    subgraph Data["Data Modules (src/lib/data/)"]
        DProfile["profile.ts"]
        DSkills["skills.ts"]
        DProjects["projects.ts"]
        DExp["experience.ts"]
        DLog["research-log.ts"]
    end

    subgraph Utils["Utilities & Server Mailer"]
        Schema["src/lib/util/contact-form-schema.ts\n(Zod Schema)"]
        FSClient["src/lib/util/formsubmit-client.ts\n(Browser FormSubmit + mailto)"]
        GSAPUtil["src/lib/util/gsap.ts\n(ScrollTrigger + Reduced Motion)"]
        ServerMailer["src/lib/server/contact-mailer.ts\n(Optional SendGrid + mailto)"]
    end

    Browser <--> Layout
    Layout --> Nav
    Layout --> HomePage
    Layout --> PrivacyPage
    HomePage --> Hero & Skills & Work & Exp & Log & Contact & Footer

    Hero --> DProfile
    Skills --> DSkills
    Work --> DProjects
    Exp --> DExp & DProfile
    Log --> DLog
    Contact --> DProfile & Schema & FSClient

    Hero & Skills & Work & Exp & Log --> GSAPUtil
    Contact -- "JS disabled or PUBLIC_FORMSUBMIT_TARGET unset" --> PageAction
    PageAction --> Schema & ServerMailer & DProfile
```

---

## 5. How the Application Works

1. **Root Layout (`src/routes/+layout.svelte`):** Loads local Inter font weights (`300`–`700`), global SCSS (`src/app.scss`), the top `<NavBar>` (which tracks viewport intersection via `useViewportAction.ts` to toggle the `back to top` control), and the fixed desktop `<Socials>` sidebar (`src/lib/components/socials.svelte`).
2. **Main Portfolio (`src/routes/+page.svelte`):** Renders `<HeroSection />`, `<SkillsSection />`, `<WorkSection />`, `<ExperienceSection />`, `<ResearchLogSection />`, `<ContactMeSection {form} />`, and `<Footer />` inside `<main>`, along with Open Graph and Twitter Card `<svelte:head>` tags.
3. **Static Assets (`static/`):** Serves `/Rishabh-Pareek-CV.pdf`, `/images/profile-portrait.png`, `/images/projects/*.svg`, `/og-image.png`, `/robots.txt`, `/sitemap.xml`, `/favicon.svg`, and `/checkmark.svg` directly.
4. **Privacy Policy (`src/routes/privacy-policy/+page.svelte`):** Documents cookie-free browsing and explains how contact inquiries are transmitted via FormSubmit, optional SendGrid, or `mailto:`.

---

## 6. Contact Form Workflow

FormSubmit's `/ajax/` endpoint rejects headerless server-to-server requests, so browser-originated submissions with JavaScript enabled use `submitFormSubmitAjax()` in `src/lib/util/formsubmit-client.ts` (allowing the browser to send the real site `Origin` and `Referer` headers naturally without spoofing). Non-JavaScript submissions and unconfigured environments fall back to the SvelteKit server action in `src/routes/+page.server.ts`.

```mermaid
flowchart TD
    Submit["User submits Contact Form"] --> Guard{"isSubmitting?"}
    Guard -- "Yes" --> Ignore["Cancel duplicate submit"]
    Guard -- "No" --> ClientVal["Browser Zod Validation\n(contactFormSchema: fields, consent, website honeypot)"]

    ClientVal -- "Invalid / Honeypot filled" --> ShowErrors["Show inline field/consent errors"]
    ClientVal -- "Valid" --> CheckTarget{"PUBLIC_FORMSUBMIT_TARGET\nset?"}

    CheckTarget -- "Yes (JS enabled)" --> FS["POST https://formsubmit.co/ajax/{target}\n(8000ms AbortController timeout)"]
    FS -- "res.ok AND success === true/'true'" --> Success["Show success banner & reset form"]
    FS -- "Rejected / HTTP error / Malformed / Timeout / Network error" --> Fallback["Show subtle fallback notice +\nOpen Email Client (mailto:)"]

    CheckTarget -- "No or JS disabled" --> ServerAction["POST +page.server.ts\nIndependent Server Zod Validation"]
    ServerAction -- "Invalid" --> Fail400["Return fail(400, errors, values)"]
    ServerAction -- "Valid" --> SGCheck{"SENDGRID_API_KEY (SG.*)\n& CONTACT_FROM_EMAIL set?"}
    SGCheck -- "Yes" --> SendGrid["POST https://api.sendgrid.com/v3/mail/send"]
    SendGrid -- "2xx" --> Success
    SendGrid -- "Error / Network failure" --> Fallback
    SGCheck -- "No" --> Fallback
```

---

## 7. Animation and Accessibility Approach

- **GSAP + ScrollTrigger (`src/lib/util/gsap.ts`):**
  - Centralizes `ScrollTrigger` registration (`getGsap()`) and `prefersReducedMotion()` detection.
  - Reveal animations (`createRevealAnimation`) animate `y` transforms with `clearProps: 'transform'` and **never** hide elements at `opacity: 0` pre-scroll, keeping content readable even if JavaScript or ScrollTrigger has not run.
  - `skills.section.svelte` uses a per-row GSAP timeline to draw horizontal hairline dividers (`scaleX: 0 -> 1`), lift category headers, and stagger skill items.
  - `experience.section.svelte` and `certifications.section.svelte` use `ScrollTrigger` scrub timelines for SVG path drawing and render lines immediately (`strokeDashoffset: 0`) when reduced motion is preferred.
- **Accessibility:**
  - Respects `(prefers-reduced-motion: reduce)` in both GSAP helpers and SCSS transitions.
  - Interactive controls (navigation toggle, footer links, privacy back link, Technical Arsenal skill buttons, CV download link, and contact submit/fallback controls) maintain `>= 44px` touch targets and `:focus-visible` outlines.
  - `project-modal.svelte` implements `role="dialog"`, `aria-modal="true"`, `Tab`/`Shift+Tab` focus trapping, `Escape` dismissal, and focus restoration to the triggering button.

---

## 8. Project Structure

```text
rishabh-pareek-portfolio/
├── .env.example
├── LICENSE-DOCUMENTATION
├── README.md
├── package.json
├── playwright.config.ts
├── svelte.config.js
├── tsconfig.json
├── static/
│   ├── Rishabh-Pareek-CV.pdf
│   ├── og-image.png
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── checkmark.svg
│   ├── favicon.svg
│   ├── fonts/type-writer.ttf
│   └── images/
│       ├── profile-portrait.png
│       └── projects/*.svg
├── src/
│   ├── app.html
│   ├── app.scss
│   ├── routes/
│   │   ├── +layout.svelte
│   │   ├── +page.svelte
│   │   ├── +page.server.ts
│   │   └── privacy-policy/+page.svelte
│   ├── sass/
│   │   ├── _base.scss
│   │   ├── _variables.scss
│   │   └── main.scss
│   └── lib/
│       ├── components/
│       │   ├── nav-bar.svelte
│       │   ├── socials.svelte
│       │   └── home/sections/
│       │       ├── footer.svelte
│       │       ├── hero.section.svelte
│       │       ├── contact/ (contact-me.section.svelte, form-field.svelte)
│       │       ├── experience/ (experience, certifications, learning-profiles)
│       │       ├── my-work/ (work.section.svelte, work-item.svelte, project-modal.svelte)
│       │       ├── research-log/research-log.section.svelte
│       │       └── skills/ (skills.section.svelte, skill-icon.svelte)
│       ├── data/ (experience.ts, profile.ts, projects.ts, research-log.ts, skills.ts)
│       ├── server/ (contact-mailer.ts, contact-mailer.test.ts)
│       └── util/ (contact-form-schema.ts, formsubmit-client.ts, gsap.ts, useViewportAction.ts, *.test.ts)
└── tests/
    └── portfolio.spec.ts
```

---

## 9. Installation and Local Development

**Prerequisites:** Node.js `24.x` (as declared in `package.json` `engines.node`) and `npm`.

```bash
git clone https://github.com/rishii-sudo/rishabh-pareek-portfolio.git
cd rishabh-pareek-portfolio
npm install
npm run dev
```

---

## 10. Environment Variables

Copy `.env.example` to `.env.local` for local testing or configure variables in Vercel Project Settings:

| Variable | Scope | Purpose |
| :--- | :--- | :--- |
| `PUBLIC_FORMSUBMIT_TARGET` | Public (`$env/dynamic/public`) | FormSubmit endpoint identifier (NOT a secret). Set temporarily to the recipient email during initial FormSubmit activation, then replace with FormSubmit's anonymized token. |
| `SENDGRID_API_KEY` | Server-only (`$env/dynamic/private`) | Optional SendGrid API key (`SG.*`) used by `+page.server.ts` / `contact-mailer.ts` for non-JS or server fallback delivery. |
| `CONTACT_FROM_EMAIL` | Server-only (`$env/dynamic/private`) | Verified sender email address required when `SENDGRID_API_KEY` is configured. |
| `CONTACT_TO_EMAIL` | Server-only (`$env/dynamic/private`) | Optional recipient override for SendGrid fallback; defaults to `profile.email`. |

If neither `PUBLIC_FORMSUBMIT_TARGET` nor SendGrid is configured, the form safely degrades to a pre-filled `mailto:` fallback.

---

## 11. Available npm Scripts

| Script | Command | Purpose |
| :--- | :--- | :--- |
| `dev` | `vite dev` | Start local Vite development server |
| `build` | `vite build` | Build SSR and client bundles for production |
| `preview` | `vite preview` | Preview the production build locally |
| `check` | `svelte-kit sync && svelte-check --tsconfig ./tsconfig.json` | Run SvelteKit type generation and TypeScript/Svelte diagnostics |
| `check:watch` | `svelte-kit sync && svelte-check --tsconfig ./tsconfig.json --watch` | Watch mode for `svelte-check` |
| `test:unit` | `vitest run` | Run Vitest unit tests |
| `test:e2e` | `playwright test` | Run Playwright E2E tests |
| `lint` | `prettier --check . && eslint .` | Formatting/lint check (note: `prettier` is in `devDependencies`, while `eslint` is not currently installed in `package.json`) |

---

## 12. Testing and Quality Checks

```mermaid
flowchart LR
    Install["npm install"] --> Dev["npm run dev\n(Local Dev)"]
    Install --> Check["npm run check\n(svelte-check)"]
    Check --> Unit["npm run test:unit\n(Vitest: 17 unit tests)"]
    Unit --> Build["npm run build\n(Vite SSR + Client)"]
    Build --> E2E["npx playwright test\n(Playwright: 17 E2E tests on :4173)"]
```

- **Unit tests (`vitest run`):**
  - `src/lib/util/contact-form-schema.test.ts`: Zod field validation, consent, and honeypot constraints.
  - `src/lib/util/formsubmit-client.test.ts`: Mocked FormSubmit success, rejection, HTTP errors, malformed JSON, timeouts, network errors, and `mailto:` URL encoding.
  - `src/lib/server/contact-mailer.test.ts`: Optional SendGrid fallback success/error states and unconfigured `mailto:` fallback.
- **E2E tests (`tests/portfolio.spec.ts`):**
  - Layout overflow & console error checks across `1440px`, `768px`, `390px`, `375px`, and `360px`.
  - Technical Arsenal row/skill counts, direct CV PDF response & download behavior, certifications & learning profiles, contact form validation/honeypot/duplicate-submit guard, interactive Case Study modal focus trap, Research Log filtering, fixed 7-link social sidebar overlap checks, scroll-triggered timeline behavior, `prefers-reduced-motion`, and SEO/touch-target checks.

---

## 13. Build and Deployment

- **Adapter Configuration (`svelte.config.js`):** Uses `@sveltejs/adapter-vercel` with `runtime: 'nodejs22.x'` on Linux/Vercel environments. On Windows outside Vercel (`process.platform === 'win32' && !process.env.VERCEL`), `svelte.config.js` falls back to a local no-op `local-win-preview` adapter to avoid POSIX symlink `EPERM` errors when running `npm run build` locally.
- **Deployment:** Pushing to `main` triggers Vercel's GitHub integration automatically. Do not commit `.env*` files (except `.env.example`) or build output (`.svelte-kit/`).

---

## 14. Privacy and Security Considerations

- **No Tracking Cookies:** The portfolio does not include third-party advertising trackers or analytics cookies.
- **Public vs. Private Configuration:** `PUBLIC_FORMSUBMIT_TARGET` is intentionally public via `$env/dynamic/public` and should use FormSubmit's anonymized endpoint token after activation rather than exposing a personal email address. Server-side SendGrid credentials (`SENDGRID_API_KEY`, `CONTACT_FROM_EMAIL`) remain strictly in `$env/dynamic/private`.
- **Validation & Anti-Spam Boundaries:** Browser-side Zod validation and the `website` honeypot can be bypassed by automated HTTP clients; FormSubmit provides server-side `_honey` filtering for browser AJAX requests, and `+page.server.ts` enforces independent server-side Zod validation for server/non-JS submissions.
- **Safe External Links & Logs:** External links use `target="_blank"` with `rel="noopener noreferrer"`. Contact delivery helpers avoid logging message contents, sender emails, or secrets.

---

## 15. Current Project Status

| Area / Entry | Status | Notes |
| :--- | :--- | :--- |
| Portfolio Site & UI | Implemented | Live on Vercel (`https://rishabh-pareek-portfolio.vercel.app/`); canonical URL / `og:url` pending permanent custom domain decision |
| Contact Form (Browser FormSubmit) | Implemented (Pending Live Activation Verification) | Unit and Playwright tested; requires one-time Vercel `PUBLIC_FORMSUBMIT_TARGET` activation |
| Privacy Gateway | Early development · M1 foundation implemented | Read-only local Go diagnostics; planned enforcement features are not marked complete |
| Scam Tracker India | Deployed | Full-stack web app (`scam-tracker-india.vercel.app`) |
| AirPulse | Experimental research prototype | Wi-Fi CSI signal-processing prototype; not a clinically validated medical device |
| Android Security Research & Forensics Lab | Research / lab work | Self-owned emulator and physical test devices |
| Red Team / Blue Team Home Lab | Personal laboratory | Isolated VMware lab on owned virtual machines |
| NIRAMAYA-SETU | Secondary engineering prototype | Frontend referral workflow prototype |

---

## 16. License and Attribution

The **documentation** in this repository—including `README.md`, original written documentation, and original Mermaid diagrams—is licensed under the **Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)** license. See [LICENSE-DOCUMENTATION](./LICENSE-DOCUMENTATION) for the full official legal text.

**Scope clarification:**
- CC BY-NC 4.0 applies **only** to `README.md`, original written documentation, and original diagrams/visual documentation assets created for this repository.
- CC BY-NC 4.0 does **not** apply to the software source code.
- No separate open-source software license is currently granted for the portfolio source code; all rights to the source code remain reserved unless explicitly licensed otherwise.
- All third-party dependencies (`svelte`, `@sveltejs/kit`, `gsap`, `zod`, `vitest`, `@playwright/test`, `@fontsource/inter`, etc.) retain their respective licenses.
