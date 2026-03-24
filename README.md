# Resume Site

A modern, minimal resume/CV website built with Next.js 15. Fully configurable through JSON files -- no database required. Supports multiple languages, dark/light mode and deploys anywhere.

## Features

- **No Database Required** -- All content stored in JSON files, easy to edit and version control
- **Multi-Language** -- Route-based i18n (`/en`, `/tr`, etc.), add any language
- **Dark / Light Mode** -- System preference detection with manual toggle, no FOUC
- **SEO Optimized** -- JSON-LD structured data, sitemap, robots.txt, Open Graph tags
- **Security Hardened** -- CSP, HSTS, X-Frame-Options, Permissions-Policy headers
- **Setup Wizard** -- Interactive first-time setup at `/setup` (dev mode only)
- **Deploy Anywhere** -- Vercel, GitHub Pages, Docker, any VPS
- **Fully Responsive** -- Mobile-first design, 680px centered content area
- **Print Ready** -- Clean print styles with automatic element hiding

## Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| Next.js | 15.x | Framework (App Router) |
| React | 19.x | UI Library |
| Tailwind CSS | 4.x | Styling |
| TypeScript | 5.x | Type Safety |
| DM Sans | - | Primary Font |
| Geist Mono | - | Monospace Font |

## Quick Start

### 1. Clone and Install

```bash
git clone https://github.com/sadeuckun/resume-site.git
cd resume-site
npm install
```

### 2. Configure

**Option A: Setup Wizard (Recommended)**

```bash
npm run dev
# Open http://localhost:3000/setup
```

Follow the step-by-step wizard to configure your site. It generates all necessary files automatically.

**Option B: Manual Configuration**

1. Copy the environment file:

```bash
cp .env.example .env.local
```

2. Edit `.env.local`:

```
NEXT_PUBLIC_LANGUAGES=en,tr
NEXT_PUBLIC_DEFAULT_LANG=en
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

3. Edit `data/site.config.json` with your personal information
4. Edit content files in `data/content/{lang}/` for each language
5. Edit UI labels in `data/i18n/{lang}.json`
6. Place your profile photo at `public/images/profile.jpg`

### 3. Run

```bash
npm run dev
# Open http://localhost:3000
```

For detailed installation and deployment instructions (including Vercel, GitHub Pages, Docker, VPS and aaPanel), see:

- `installation.md` (English)
- `installation.tr.md` (Turkish)

## Configuration

### Environment Variables (`.env.local`)

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_LANGUAGES` | Comma-separated language codes | `en,tr` |
| `NEXT_PUBLIC_DEFAULT_LANG` | Default language | `en` |
| `NEXT_PUBLIC_SITE_URL` | Production URL (for SEO) | `https://yourdomain.com` |

### Site Config (`data/site.config.json`)

```json
{
  "name": "Your Name",
  "title": "Your Title",
  "email": "you@example.com",
  "profileImage": "/images/profile.jpg",
  "defaultLanguage": "en",
  "availableLanguages": ["en", "tr"],
  "enabledSections": ["hero", "about", "experience", "education", "skills", "projects", "certifications", "contact"],
  "socialLinks": [
    { "platform": "github", "url": "https://github.com/username" }
  ]
}
```

## Setup Screenshots

### Personal Info

![Personal Info](screenshots/personal-info.png)

### Social Links

![Social Links](screenshots/socials.png)

### Languages and CV Upload

![Languages](screenshots/langs.png)

### Theme

![Theme](screenshots/theme.png)

### Sections

![Sections](screenshots/sections.png)


### Content Files

Each language has its own content directory under `data/content/{lang}/`:

| File | Content |
|------|---------|
| `hero.json` | Name, title, CV button text |
| `about.json` | About/bio text |
| `experience.json` | Work experience and projects |
| `education.json` | Education history |
| `skills.json` | Skill categories |
| `projects.json` | Personal projects |
| `certifications.json` | Certifications |
| `contact.json` | Footer/contact section |

### Adding a New Language

1. Add the language code to `NEXT_PUBLIC_LANGUAGES` in `.env.local`
2. Add it to `availableLanguages` in `data/site.config.json`
3. Create `data/content/{lang}/` directory with all section JSON files
4. Create `data/i18n/{lang}.json` with UI labels

## Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### GitHub Pages

1. Enable GitHub Pages in your repository settings
2. The included GitHub Actions workflow (`.github/workflows/deploy-gh-pages.yml`) handles the build and deploy automatically
3. Set your environment variables as GitHub repository variables

### Docker

```bash
docker compose up -d
```

Or build manually:

```bash
docker build -t resume-site .
docker run -p 3000:3000 resume-site
```

### VPS / Self-Hosted

```bash
npm run build
npm start
```

## Project Structure

```
src/
  app/
    [lang]/           # Dynamic language routes
    setup/            # Setup wizard (dev mode only)
    api/              # API routes (data serving, setup)
    layout.tsx        # Root layout (fonts, theme script)
    globals.css       # Tailwind + theme CSS variables
    sitemap.ts        # Dynamic sitemap generation
    robots.ts         # Robots.txt generation
  components/
    sections/         # Page sections (Hero, About, etc.)
    ui/               # Reusable UI components
    pdf/              # PDF generation
    seo/              # SEO components (JSON-LD)
  lib/                # Utilities (data loading, i18n, types)
data/
  site.config.json    # Global configuration
  content/{lang}/     # Content per language
  i18n/{lang}.json    # UI labels per language
```

## Supported Social Platforms

github, linkedin, medium, youtube, x, instagram, dribbble, behance, stackoverflow, devto, hashnode, codepen, gitlab, npm, website

## License

MIT
