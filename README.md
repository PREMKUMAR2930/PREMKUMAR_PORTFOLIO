# Premkumar S — Developer Portfolio

A modern, responsive personal developer portfolio built with **React**, **TypeScript**, **Vite**, **plain responsive CSS**, and **Lucide icons** (`lucide-react`). All portfolio content is centralized in [`src/data.ts`](src/data.ts) for quick updates.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Plain responsive CSS with glassmorphism, dark navy/purple radial glows, and `prefers-reduced-motion` support
- **AI Assistant:** Vercel AI SDK (`ai`, `@ai-sdk/react`) with `ToolLoopAgent` and a Vercel Function endpoint (`/api/chat`)
- **Icons:** `lucide-react` + lightweight inline SVG brand marks
- **Typography:** Google Fonts (`Outfit` for headings, `Inter` for body text, `JetBrains Mono` for code snippet)

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. **Build for production**

   ```bash
   npm run build
   ```

4. **Preview the production build locally**

   ```bash
   npm run preview
   ```

5. **Run with the AI Assistant API locally (via Vercel CLI)**

   Plain `vite` serves the static SPA without serverless functions. To test `/api/chat` locally, set `AI_GATEWAY_API_KEY` in `.env.local` (or link a Vercel project with `vercel env pull`) and run:

   ```bash
   npx vercel dev
   ```

   When deployed on Vercel, AI Gateway authenticates automatically via Vercel OIDC (`VERCEL_OIDC_TOKEN`) or your configured `AI_GATEWAY_API_KEY`.

## What to Update Before Deploying

All editable profile data, links, skills, projects, education, and certificates live in [`src/data.ts`](src/data.ts):

1. **Email Address (`src/data.ts`)**
   - `portfolioData.personal.email` is configured as `premkumarsrinivasan2005@gmail.com` and powers both the displayed contact link and the `mailto:` target used by the contact form and footer. Update it anytime in `src/data.ts`.

2. **Resume PDF (`public/resume.pdf`)**
   - Place your resume PDF file at `public/resume.pdf`.
   - The **Download Resume** button in the hero section links to `/resume.pdf` and downloads it as `Premkumar_S_Resume.pdf` (configurable via `portfolioData.personal.resumePath` and `portfolioData.personal.resumeFileName` in `src/data.ts`).

3. **Project Live Demo URLs (`src/data.ts`)**
   - In `portfolioData.projects.items`, each project currently has `liveDemoUrl: null`, which renders the **Live Demo** button in a disabled state.
   - Replace `null` with your deployed URL string (e.g., `'https://your-demo-url.com'`) to automatically enable the button.

4. **SEO / Open Graph Image (optional)**
   - Update [`index.html`](index.html) if you want to add an `og:url` or `og:image` meta tag once your portfolio is deployed to a custom domain.

## Project Structure

```text
Portfolio/
├── api/
│   └── chat.ts
├── index.html
├── package.json
├── README.md
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── public/
│   └── favicon.svg
└── src/
    ├── App.tsx
    ├── data.ts
    ├── index.css
    ├── main.tsx
    ├── hooks/
    │   └── useReveal.ts
    ├── lib/
    │   └── portfolio-agent.ts
    └── components/
        ├── AboutSection.tsx
        ├── BrandIcons.tsx
        ├── CertificatesSection.tsx
        ├── ContactSection.tsx
        ├── EducationSection.tsx
        ├── Footer.tsx
        ├── HeroSection.tsx
        ├── Navbar.tsx
        ├── PortfolioAssistant.tsx
        ├── ProjectsSection.tsx
        ├── Reveal.tsx
        ├── SectionHeader.tsx
        └── SkillsSection.tsx
```
