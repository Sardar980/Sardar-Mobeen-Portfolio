# Mobeen Ul Islam — Personal Portfolio

A modern, responsive personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**, highlighting software engineering education, data science & machine learning repositories, verified certifications, and professional experience.

## Features

- **Dark / Light Theme Toggle** — Persisted in `localStorage` with flash-free initialization and WCAG-conscious contrast.
- **Custom Animated Backdrop** — GPU-friendly canvas combining radial gradients, subtle architectural grid lines, and pointer-responsive particles (respects `prefers-reduced-motion`).
- **Prominent Real Portrait** — Displays `public/assets/profile.jpg` (sourced directly from Mobeen's public GitHub profile `Sardar980`, unaltered).
- **Live GitHub Integration** — Fetches real public profile details and repositories from `https://api.github.com/users/Sardar980` with a verified cached snapshot fallback if API rate limits occur.
- **Interactive Project Showcase** — Category filtering, flagship 9 view + expandable archive showing all 14 real GitHub repositories and 2 planned concepts, bespoke SVG editorial cover art, and detailed project modals.
- **Verified Certifications Gallery** — 5 verified IBM & Johns Hopkins University credentials with direct Coursera verification links and inline PDF modal previewing.
- **Europass CV Integration** — Real PDF availability checking (`public/assets/Europass_CV.pdf`) powering **View Europass CV** and **Download Europass CV** (`Mobeen_Ul_Islam_Europass_CV.pdf`). Displays clear setup instructions when the PDF is not yet added.
- **Contact Section** — Email, dual phone numbers, WhatsApp, LinkedIn, GitHub, copy-to-clipboard actions, and a client-side validated form with an honest notice and instant pre-filled `mailto:` draft.
- **Accessibility & SEO** — Skip link, keyboard `Escape` modal dismissal, scroll progress bar, active nav tracking, custom 404 hash view, Open Graph tags, JSON-LD `Person` schema, and custom SVG favicon.

## Technology Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4 (`@tailwindcss/vite`)
- Framer Motion
- Lucide React

## Asset Structure

Place your original files in `public/assets/` to enable full portrait, CV, and certificate PDF rendering:

```text
public/
  assets/
    profile.jpg                      # Original portrait (pre-populated from GitHub avatar; replace with higher-res copy if desired)
    Europass_CV.pdf                  # Drop your latest Europass CV PDF here
    certificates/
      ibm-data-science.pdf           # IBM Data Science Professional Certificate
      johns-hopkins-statistics.pdf   # Advanced Statistics for Data Science
      data-visualization.pdf         # Data Visualization with Python: Hands-On Projects
      generative-ai.pdf              # Generative AI: Elevate Your Data Science Career
      data-scientist-career.pdf      # Data Scientist Career Guide and Interview Preparation
```

## File Organization

```text
src/
  components/    # AmbientBackground, BrandIcons, Navbar, Modals, ProjectArtwork, NotFoundView
  sections/      # Hero, About, Education, Skills, Projects, Certifications, Experience, CV, GitHub/LinkedIn, Contact, Footer
  data/          # Editable profile.ts, projects.ts, certificates.ts, githubFallback.ts
  hooks/         # useTheme, useGitHubData, useAssetAvailability
  utils/         # resolveAssetUrl helper for GitHub Pages compatibility
```

## Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build locally
npm run preview
```

## GitHub Pages Deployment

The project is pre-configured with `base: './'` in `vite.config.ts` and includes `.github/workflows/deploy.yml` for automatic deployment to GitHub Pages whenever you push to `main`.

1. Push this directory to a GitHub repository (e.g., `Sardar980.github.io` or `portfolio`).
2. In your GitHub repository go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. For a custom domain in the future, add your domain in **Settings → Pages → Custom domain** (and add a `public/CNAME` file).

## Notes & Data Accuracy

- No personal information, proficiency percentages, endorsements, or live demo links were invented.
- On GitHub, `Sardar980/student-performance-prediction` currently carries the description `"Machine Learning model to predict SpaceX Falcon 9 first stage landings."` while containing `01-student-performance-prediction.zip`. Updating that repository's description on GitHub will keep live API cards accurate too.
- To enable automatic contact form delivery without a mail client, connect the form in `src/sections/ContactSection.tsx` to Formspree, EmailJS, or Resend.
