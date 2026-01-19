# Deployment Guide

This guide explains how to host your B2B IT Equipment Rental Website.

## Prerequisites

1. Ensure your code is pushed to a Git repository (GitHub, GitLab, or Bitbucket)
2. Have the repository URL ready

---

## Option 1: Deploy to Vercel (Recommended) ⚡

**Easiest and fastest option for React apps**

### Steps:

1. **Build the project locally (optional test)**
   ```bash
   npm install
   npm run build
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with GitHub/GitLab/Bitbucket
   - Click "New Project"
   - Import your Git repository
   - Vercel will auto-detect it's a Vite project
   - Click "Deploy"

3. **That's it!** Your site will be live in ~2 minutes

**Configuration:**
- Build Command: `npm run build` (auto-detected)
- Output Directory: `dist` (auto-detected)
- Install Command: `npm install` (auto-detected)

**Custom Domain:**
- After deployment, go to Project Settings → Domains
- Add your custom domain

---

## Option 2: Deploy to Netlify 🌐

**Similar to Vercel, also very easy**

### Steps:

1. **Build the project:**
   ```bash
   npm install
   npm run build
   ```

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/login
   - Drag and drop the `dist` folder, OR
   - Click "New site from Git" → Connect repository

3. **Configure build settings (if using Git):**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy site"

**Note:** The `_redirects` file will be automatically created from `.netlify.toml` to handle React Router.

---

## Option 3: Deploy to GitHub Pages 📦

**Free hosting with GitHub**

### Steps:

1. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update `package.json`:**
   Add to scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

3. **Update `vite.config.ts`:**
   Add `base: '/your-repo-name/'` if your repo is not at root

4. **Deploy:**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages:**
   - Go to repository Settings → Pages
   - Select `gh-pages` branch
   - Your site will be at: `https://username.github.io/repo-name`

---

## Option 4: Manual Hosting 🖥️

For hosting on your own server or traditional web hosting:

1. **Build the project:**
   ```bash
   npm install
   npm run build
   ```

2. **Upload contents of `dist` folder** to your web server

3. **Configure your web server** to redirect all routes to `index.html`:
   - **Apache:** Add `.htaccess` file
   - **Nginx:** Configure `try_files`
   - **IIS:** Configure URL rewrite rules

---

## Important Notes

✅ Your app uses React Router, so ensure your hosting platform redirects all routes to `index.html` (SPA routing)

✅ Vercel and Netlify handle this automatically with the config files provided

✅ After deployment, test all routes (`/`, `/services`, `/about`, `/contact`) to ensure they work

✅ Custom domains can be added in the hosting platform's settings

---

## Quick Test Before Deployment

Test the build locally:
```bash
npm install
npm run build
npm run preview  # (if available) or serve the dist folder
```

