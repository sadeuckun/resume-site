## Installation Guide (English)

This guide is written for people with **zero programming knowledge**. Follow the steps slowly, in order. You do not need to understand the code.

---

### 1. What this project is

- **What it is**: A personal resume/CV website built with Next.js.
- **How it stores data**: All information (name, email, experience, etc.) is saved in simple JSON files under the `data/` folder.
- **No database**: You do not need MySQL, PostgreSQL, etc.
- **Where it runs**: It can run on your own computer, on a VPS, on aaPanel, on Vercel, on GitHub Pages, or in Docker.

---

### 2. Requirements (minimum)

You need:

- A computer with **Windows, macOS or Linux**
- **Node.js 22** (includes npm)
- **Git** (optional but recommended)

To check Node.js:

```bash
node -v
```

If you see something like `v22.x.x`, you are good.

---

### 3. Getting the project

Open a terminal (Command Prompt, PowerShell, Terminal app, etc.) and run:

```bash
git clone https://github.com/sadeuckun/resume-site.git
cd resume-site
npm install
```

This:

- Downloads the project into a `resume-site` folder.
- Installs all required JavaScript packages.

---

### 4. How data works (`data-example/` and `data/`)

- **`data-example/`**: Contains **safe example data** (fake name, example text). This is part of the open-source repository.
- **`data/`**: Contains **your real personal data**. This folder is **ignored by git** and will **not** be pushed to GitHub.

When you run the project for the first time:

- A small script (`npm run init-data`) checks if `data/site.config.json` exists.
- If it does **not** exist, it copies all example files from `data-example/` into `data/`.
- Your personal data will then live only under `data/`, never in `data-example/`.

You do **not** need to create `data/` manually. It is automatic.

---

### 5. Fast local setup (recommended, with setup wizard)

#### Step 1: Start the development server

From the project folder:

```bash
npm run dev
```

This will:

- Ensure `data/` exists (using `data-example/`).
- Start the site at `http://localhost:3000`.

#### Step 2: Open the setup wizard

In your browser, go to:

- `http://localhost:3000/setup`

You will see an **interactive setup wizard**. It has several steps:

1. **Personal info**: Name, title, email, profile photo, favicon.
2. **Social links**: GitHub, LinkedIn, etc.
3. **Languages**: Which languages your site supports (for example `en` and `tr`) and which one is default.
4. **Theme**: Choose light and dark color palettes.
5. **Sections**: Choose which sections (about, experience, education, skills, projects, certifications, contact) are visible.
6. **Section content**: Edit the content for each section in each language (text, items, etc.).
7. **Review and save**: Confirm and save.

When you click **Save** or **Save and generate**, the wizard will:

- Update `data/site.config.json`
- Update `data/content/{lang}/*.json`
- Update `data/i18n/{lang}.json`
- Write `.env.local`
- Create or update:
  - `public/images/profile.*` (profile image)
  - `public/favicon.*` (favicon)
  - `public/cv/cv-*.pdf` (CV files for each language)
- Create or update `.installed` (marker file)

You can then open:

- `http://localhost:3000`
- or `http://localhost:3000/en` and `http://localhost:3000/tr`

Your resume site is now ready.

---

### 6. Manual configuration (without wizard)

Use this only if you **cannot** use `/setup`.

#### 6.1. Create `.env.local`

Copy the example:

```bash
cp .env.example .env.local
```

Open `.env.local` and edit:

```text
NEXT_PUBLIC_LANGUAGES=en,tr
NEXT_PUBLIC_DEFAULT_LANG=en
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_GA_ID=
```

- `NEXT_PUBLIC_LANGUAGES`: Comma-separated language codes (for example `en,tr`).
- `NEXT_PUBLIC_DEFAULT_LANG`: One of the languages above.
- `NEXT_PUBLIC_SITE_URL`: Your final site URL in production (for SEO).
- `NEXT_PUBLIC_GA_ID`: Optional Google Analytics ID.

#### 6.2. Edit `data/site.config.json`

`data/site.config.json` controls basic information and settings.

Important fields:

- `name`: Your full name.
- `title`: Your role (for example `Software Developer`).
- `email`: Contact email.
- `profileImage`: Path to your profile image in `public/images`.
- `defaultLanguage` and `availableLanguages`: Language configuration.
- `enabledSections`: Which sections are shown.
- `socialLinks`: List of social platforms and URLs.

#### 6.3. Edit content files

For each language (for example `en` and `tr`), there is a folder:

- `data/content/en/`
- `data/content/tr/`

Inside each:

- `hero.json` – main header section
- `about.json` – about/bio text
- `experience.json` – work experience
- `education.json` – education history
- `skills.json` – skill categories
- `projects.json` – personal projects
- `certifications.json` – certificates
- `contact.json` – footer/contact section

You can open these files with any text editor and change the text.

#### 6.4. Edit UI labels

For each language:

- `data/i18n/en.json`
- `data/i18n/tr.json`

These files contain labels like `about`, `experience`, `downloadCv`, etc. You can translate or adjust them.

---

### 7. Running in production locally

For a **production build** on your own machine:

```bash
npm run build
npm start
```

This will:

- Ensure `data/` exists (`init-data` runs automatically).
- Build an optimized version of the site.
- Start it on port 3000.

Visit `http://localhost:3000`.

---

### 8. Deploy to Vercel (recommended)

Vercel is a hosting platform made for Next.js.

Basic steps:

1. Push your project to GitHub (for example `github.com/sadeuckun/resume-site`).
2. Create a Vercel account and click **New Project**.
3. Select your GitHub repository.
4. In **Environment Variables**, set:
   - `NEXT_PUBLIC_LANGUAGES`
   - `NEXT_PUBLIC_DEFAULT_LANG`
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_GA_ID` (optional)
5. Deploy.

Notes:

- `/setup` works only in **development mode** (local). It will not be visible on Vercel, and that is normal.
- Your `data/` files in production should be created before build (for example using `data-example/` in your development environment).

---

### 9. Deploy to GitHub Pages

GitHub Pages hosts static files. This project uses **Next.js static export** plus a GitHub Actions workflow.

Steps:

1. Enable **GitHub Pages** in your repository settings (for example `GitHub Pages → Source: GitHub Actions`).
2. In **Settings → Secrets and variables → Actions → Variables**, add:
   - `NEXT_PUBLIC_LANGUAGES`
   - `NEXT_PUBLIC_DEFAULT_LANG`
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_GA_ID` (optional)
3. Commit and push to the `main` branch.

The workflow file:

- `.github/workflows/deploy-gh-pages.yml`

will:

- Install dependencies.
- Run `npm run init-data` (to ensure `data/` exists).
- Run `npm run build:static` to produce a static site under `out/`.
- Upload and deploy that folder to GitHub Pages.

---

### 10. Docker deployment

You can run the site in Docker. The recommended flow is:

1. **On your local machine**:
   - Run `npm run dev`.
   - Use `http://localhost:3000/setup` to configure everything.
   - This fills:
     - `data/`
     - `.env.local`
     - `public/images/profile.*`
     - `public/cv/*`
     - `public/favicon.*`

2. **On the server** (with Docker):

   Prepare a folder on the server that contains:

   - The project files.
   - Your `data/` folder (copied from local).
   - Your `.env.local`.
   - Your `public/images/profile.*` and `public/cv/*` if you customized them.

3. Update `docker-compose.yml` (or your own compose file) to mount volumes:

   ```yaml
   services:
     web:
       build: .
       ports:
         - "3000:3000"
       env_file:
         - .env.local
       volumes:
         - ./data:/app/data
         - ./public/images:/app/public/images
         - ./public/cv:/app/public/cv
       restart: unless-stopped
   ```

4. Start the container:

   ```bash
   docker compose up -d
   ```

Important:

- The **data and media files live on the host** via volumes. If you remove the container, **your data is not deleted**.
- The `/setup` route is disabled in production (Docker runs with `NODE_ENV=production` by default).

---

### 11. VPS / Self‑hosted deployment

There are many ways to deploy on a VPS. Here are common options.

#### 11.1. PM2 + Nginx + HTTPS (Let’s Encrypt)

1. **Install Node.js 22** on the server (using your package manager or NodeSource).
2. Copy the project to the server (via git clone or SFTP).
3. In the project folder:

   ```bash
   npm install
   npm run init-data
   npm run build
   npm install -g pm2
   pm2 start npm --name resume-site -- start
   pm2 save
   pm2 startup
   ```

4. Install **Nginx** (reverse proxy).
5. Create an Nginx site config pointing to `http://127.0.0.1:3000`.
6. Use **Certbot** to get a free HTTPS certificate and enable automatic renewal.

#### 11.2. systemd + Nginx

Instead of PM2, you can create a `systemd` service that runs `npm start` after `npm run build`.

#### 11.3. Caddy

With Caddy, you can define a simple Caddyfile that:

- Proxies your domain to `127.0.0.1:3000`.
- Automatically obtains and renews HTTPS certificates.

---

### 12. aaPanel deployment

You can deploy either as a **Node.js app with Nginx** or using **Docker** inside aaPanel.

#### 12.1. aaPanel + Node.js (Nginx + PM2 under the hood)

1. In aaPanel, install the **Node.js** and **Nginx** plugins.
2. Upload your project or pull it from Git.
3. Use the Node.js manager in aaPanel to:
   - Set the project path.
   - Run `npm install`, `npm run init-data`, `npm run build`.
   - Start the app with `npm start`.
4. Create a website in aaPanel, select Nginx, and configure a reverse proxy to your Node.js app port.
5. Use aaPanel’s **Let’s Encrypt** integration to enable HTTPS.

#### 12.2. aaPanel + Docker

1. Install the Docker plugin in aaPanel.
2. Build or pull the Docker image for this project.
3. Create a container:
   - Map port `3000` inside the container to a public port (for example `8080`).
   - Mount volumes for:
     - `data/`
     - `.env.local`
     - `public/images`
     - `public/cv`
4. In aaPanel, create an Nginx site that proxies your domain to the container’s port.
5. Enable HTTPS with Let’s Encrypt.

---

### 13. Security notes

- **Do not commit**:
  - `data/`
  - `.env.local`
  - any `public/cv/*.pdf` that contain real personal data.
- The setup endpoints (`/api/setup` and `/api/setup-assets`):
  - Only work in **development mode** by default.
  - Can be additionally protected with a `SETUP_TOKEN` environment variable if needed.
- Content Security Policy (CSP) headers are enabled to reduce common attack vectors.
- For extra protection, you can add:
  - Rate limiting in Nginx or Caddy.
  - Basic auth in front of the site if it is private.

---

### 14. Backup and restore

To back up your site configuration:

- Copy:
  - `data/`
  - `.env.local`
  - `public/images/profile.*`
  - `public/cv/*`
  - `public/favicon.*` (if customized)

To restore on a new server:

1. Deploy the code.
2. Install dependencies.
3. Copy the backup folders/files into the same paths.
4. Run `npm run build` and `npm start` (or restart your Docker container / process manager).

---

### 15. Quick checklist (for non‑technical users)

1. Install Node.js 22.
2. Download the project (`git clone` or ZIP).
3. Run `npm install`.
4. Run `npm run dev`.
5. Open `http://localhost:3000/setup`.
6. Fill in your information and save.
7. Confirm `http://localhost:3000/en` or `http://localhost:3000/tr` works.
8. Choose a deployment method:
   - Vercel
   - GitHub Pages
   - Docker
   - VPS / aaPanel
9. Back up your `data/` and `.env.local`.

---

### 16. Technical test checklist

For developers or advanced users, here is a test matrix:

- **Local development**
  - `npm run init-data` creates `data/` from `data-example/` when `data/site.config.json` is missing.
  - `npm run dev` starts without errors and `/setup` is accessible.
  - Completing the setup wizard updates:
    - `data/site.config.json`
    - `data/content/{lang}/*.json`
    - `data/i18n/{lang}.json`
    - `.env.local`
    - `.installed`
    - `public/images/profile.*`
    - `public/cv/*`
  - Root page `/` redirects to `/{defaultLanguage}` correctly.

- **Security**
  - `data/` is not tracked by git.
  - `.env.local` is not tracked by git.
  - `/api/data?file=...` only accepts:
    - `site.config`
    - `i18n/{lang}`
    - `content/{lang}/{section}` for allowed sections.
  - `/api/setup` and `/api/setup-assets`:
    - Return 403 in production.
    - If `SETUP_TOKEN` is set, deny requests without correct token (header `x-setup-token` or `?token=`).
  - Response headers include CSP, HSTS, X-Frame-Options and Permissions-Policy in production.

- **Build / production**
  - `npm run build` succeeds on a fresh clone (no `data/`), thanks to `init-data`.
  - `npm start` serves the site correctly on port 3000.

- **GitHub Actions / GitHub Pages**
  - Workflow installs dependencies and runs `npm run init-data` before `npm run build:static`.
  - `out/` contains language routes (for example `/en`, `/tr`).
  - GitHub Pages URL loads the site correctly with all sections.

- **Docker**
  - Image builds successfully using `Dockerfile`.
  - With volumes for `data/`, `.env.local`, `public/images`, `public/cv`, data persists when containers are recreated.
  - `/setup` is not accessible inside the running container (production mode).

- **Vercel**
  - Project deploys successfully using the GitHub repository.
  - Environment variables are correctly read from Vercel settings.
  - Sitemap and robots.txt include correct production URL.

- **VPS / aaPanel**
  - PM2 or systemd correctly restarts the process on crash/reboot.
  - Reverse proxy (Nginx/Caddy) forwards traffic to port 3000.
  - HTTPS certificate is valid and auto-renew works.


