# Sumit Kumar Jangir — Cybersecurity Portfolio Website

A modern, responsive, editorial-style personal portfolio website built from scratch for **Sumit Kumar Jangir**, a Bachelor of Computer Applications (BCA) student at Jaipur National University (JNU), Jaipur, currently pursuing a Cybersecurity Professional Course at the National Institute of Cyber Defense & AI (NICDAI).

## Tech Stack

- **React 19** + **TypeScript**
- **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (respects `prefers-reduced-motion`)
- **Lucide React Icons**
- **Custom SVG Illustrations & Vector Graphics** (zero external stock images)
- **Google Fonts**: Plus Jakarta Sans, Space Grotesk, Inter, JetBrains Mono, Caveat

## Key Features

- **Editorial Light & Dark Themes** — Persistent theme preference (`localStorage`) with crimson-red (`#E50914`) brand identity across both themes.
- **Custom Visual Assets** — Bespoke `SJ` monogram shield logo, cybersecurity favicon, hero workstation illustration, asymmetrical About Me desk illustration, dark navy CTA banner geometry, and 4 custom SVG project thumbnails.
- **Sticky Navigation** — Glassmorphic sticky header, animated active-section underline, mobile hamburger drawer, keyboard skip link, and honest **CV Coming Soon** modal until a real resume PDF is uploaded.
- **Interactive Cybersecurity Toolkit** — Filterable across 4 categories with expandable skill cards and honest learning-status labels (*Practical Lab Exposure*, *Currently Learning*, *Foundational Knowledge*) — no arbitrary percentages.
- **Featured Student Learning Projects** — 4-column responsive showcase with accessible project detail modals clearly labeling illustrative thumbnails and student lab work.
- **Interactive Cybersecurity Terminal** — Safe frontend-only simulation featuring intro typing sequence, command history (`↑`/`↓`), clickable quick command chips, and predefined commands (`help`, `whoami`, `about`, `skills`, `projects`, `education`, `contact`, `date`, `clear`).
- **Education & Professional Training Timeline** — Clean vertical crimson-accented timeline covering BCA at JNU and Cybersecurity Professional Course at NICDAI.
- **Accessible Contact Form** — Full client-side validation (`required`, email format, minimum lengths, ARIA error states) with honest backend status — no fake success notifications.

## Project Structure

```text
sumit-portfolio/
├── public/
│   └── favicon.svg                 # Custom SJ shield favicon
├── src/
│   ├── components/
│   │   ├── About.tsx               # Asymmetrical About Me section
│   │   ├── ContactForm.tsx         # Contact cards + validated form
│   │   ├── CTABanner.tsx           # Dark navy crimson-accented banner
│   │   ├── CvNoticeModal.tsx       # Honest "CV Coming Soon" modal
│   │   ├── CyberIllustration.tsx   # Bespoke Hero & About SVG illustrations
│   │   ├── CyberTerminal.tsx       # Safe interactive frontend terminal
│   │   ├── EducationTimeline.tsx   # JNU & NICDAI timeline
│   │   ├── Footer.tsx              # Minimal footer + Back to Top
│   │   ├── Hero.tsx                # Two-column editorial hero
│   │   ├── Logo.tsx                # Custom SJ monogram logo
│   │   ├── Navbar.tsx              # Sticky responsive navigation bar
│   │   ├── ProjectCard.tsx         # Project preview card
│   │   ├── ProjectModal.tsx        # Accessible project detail modal
│   │   ├── Projects.tsx            # 4-column featured projects grid
│   │   ├── ProjectThumbnails.tsx   # Custom LAN, WAN, Nmap & Kali SVGs
│   │   ├── ScrollProgress.tsx      # Top crimson reading progress bar
│   │   ├── ScrollToTop.tsx         # Floating back-to-top button
│   │   ├── SkillCard.tsx           # Expandable skill card
│   │   ├── SkillsDashboard.tsx     # Category-filterable skills toolkit
│   │   ├── SkillsOverview.tsx      # Horizontal 4-card overview band
│   │   └── ThemeToggle.tsx         # Light/Dark mode switch
│   ├── data/
│   │   └── portfolio.ts            # Centralized personal info & content config
│   ├── App.tsx                     # Root composition, theme & scroll spy
│   ├── index.css                   # Tailwind v4 design tokens & animations
│   └── main.tsx                    # React entry point
├── index.html                      # Fonts, SEO meta tags, OG & JSON-LD schema
├── package.json
└── vite.config.ts
```

## Getting Started

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```

## Updating Personal Links & CV Later

All personal details live in a single centralized file: `src/data/portfolio.ts`.

### 1. Adding a Real Downloadable CV
1. Place your PDF file in `public/`, e.g. `public/Sumit_Kumar_Jangir_CV.pdf`.
2. In `src/data/portfolio.ts`, update `SITE_CONFIG.cv`:
   ```ts
   cv: {
     isAvailable: true,
     url: '/Sumit_Kumar_Jangir_CV.pdf',
     fileName: 'Sumit_Kumar_Jangir_CV.pdf',
   },
   ```

### 2. Adding Email, LinkedIn & GitHub Links
In `src/data/portfolio.ts`, update `SITE_CONFIG.socials`:
```ts
socials: [
  {
    id: 'email',
    label: 'Email',
    url: 'mailto:your.email@example.com',
    displayValue: 'your.email@example.com',
    note: '',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/your-profile',
    displayValue: 'linkedin.com/in/your-profile',
    note: '',
  },
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/your-username',
    displayValue: 'github.com/your-username',
    note: '',
  },
],
```

### 3. Adding Project Repository / Demo Links
Update `githubUrl` and `liveDemoUrl` on any item inside `FEATURED_PROJECTS` in `src/data/portfolio.ts`.

## Connecting a Real Contact Form Backend

By default, `SITE_CONFIG.contactFormEndpoint` is `null`, so submitting valid data transparently explains that live delivery is not yet configured.

To enable live email delivery (without exposing private API keys in frontend code):
- **Option A — Formspree**: Create a free form at [formspree.io](https://formspree.io), copy your public form endpoint (`https://formspree.io/f/xxxxxxx`), and set:
  ```ts
  contactFormEndpoint: 'https://formspree.io/f/xxxxxxx',
  ```
- **Option B — Serverless API (Vercel / Netlify Functions)**: Create a `/api/contact` serverless endpoint that validates input and forwards emails using a server-side secret (e.g. Resend / SMTP), then set `contactFormEndpoint: '/api/contact'`.

## Deployment

### Vercel
1. Push the project folder to a GitHub repository.
2. Import the repository at [vercel.com](https://vercel.com).
3. Framework preset is automatically detected as **Vite**.
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy**.

### Netlify
1. Push the project to GitHub or run `npm run build` locally.
2. On [netlify.com](https://netlify.com), choose **Add new site**:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
3. Click **Deploy site**.

## Authenticity Notice

This portfolio intentionally contains **no fabricated experience, certifications, statistics, grades, dates, testimonials, or arbitrary skill percentages**. All visual assets are original vector illustrations and clearly marked as illustrative representations where applicable.
