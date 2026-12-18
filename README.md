# Melston Jaisel Sequeira — Developer Portfolio

Interactive personal developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Three.js / React Three Fiber**.

**Live Site:** [melston-portfolio.vercel.app](https://melston-portfolio.vercel.app)

---

## Highlights

- **Interactive 3D & Shader Visuals:** Custom GLSL liquid-burgundy silk shader backdrop and 3D particle wave mesh (`@react-three/fiber` / `three`) with automatic CSS fallback and `prefers-reduced-motion` support.
- **8-Door Interactive Project Showcase:** Sculpted architectural arched doors for 8 verified builds (*LiveShield AI*, *Sentinel Guard*, *Knowflow*, *TerraWatch AI*, *Resume Screening & Job Matching*, *ExpenseFlow*, *OBSERA-Health*, and *PrepPanda*) with hover previews, smooth GPU-driven camera enter/exit transitions, and statically prerendered `/projects/[slug]` case studies.
- **Technical Capabilities:** Domain filter bar, continuous dual-track technology ribbon, 8 skill domain cards, and core soft skills.
- **Story & Verified Credentials:** Sticky year timeline separated cleanly into Education (MCA at PES University, BCA at St. Aloysius College), Aura Workshops, 10 Hackathons, and Forage Industry Job Simulations, plus filterable verified certifications.
- **Direct Contact Form (EmailJS):** Validated contact form powered by `@emailjs/browser` with loading/error/confirmation states and automatic `mailto:` fallback.
- **Hardened Security Headers:** Configured in `next.config.ts` (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, `poweredByHeader: false`).

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript 5
- **Styling:** Tailwind CSS v4, `clsx`, `tailwind-merge`
- **Motion & 3D:** Framer Motion, Three.js, React Three Fiber, custom GLSL shaders
- **Icons & Email:** Lucide React, `@emailjs/browser`

---

## Project Structure

```text
melston-portfolio/
├── public/
│   ├── images/portrait.png
│   ├── projects/*.jpg                 # 8 verified project screenshots
│   └── Resume.pdf
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # Fonts, SEO metadata, OpenGraph
│   │   ├── page.tsx                   # Home -> About -> Projects -> Skills -> Story -> Certifications -> Contact
│   │   ├── projects/[slug]/page.tsx   # Static SSG case-study pages
│   │   ├── error.tsx / loading.tsx / not-found.tsx
│   │   └── globals.css / icon.svg
│   ├── components/
│   │   ├── canvas/                    # GLSL silk shader backdrop & 3D hero wave field
│   │   ├── layout/                    # Navbar & Footer
│   │   ├── projects/                  # Case study visual preview, entrance, back-to-doors button
│   │   ├── sections/                  # Hero, About, Projects, Skills, Experience, Certifications, Contact
│   │   └── ui/                        # SpotlightGlassCard, MagneticButton, ScrollProgress, BrandIcons
│   └── data/
│       ├── profile.ts                 # Identity, bio, contact links
│       ├── projects.ts                # 8 verified project case studies
│       ├── skills.ts                  # Technical categories & soft skills
│       └── experience.ts              # Education, workshops, hackathons, simulations, certifications
├── .env.example                       # EmailJS environment variable template
└── next.config.ts                     # Image optimization & HTTP security headers
```

---

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure EmailJS (optional locally; falls back to `mailto:` if omitted):**
   Copy `.env.example` to `.env.local` and fill in your credentials from [dashboard.emailjs.com](https://dashboard.emailjs.com/):
   ```env
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

---

## Production Build & Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

---

## Deploying to Vercel

1. Push the repository to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new) (Framework Preset: **Next.js**).
3. In **Project Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
4. Click **Deploy**.
