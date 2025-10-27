# Deployment Guide

This guide provides detailed instructions for deploying your interactive 3D CV to various hosting platforms.

## Table of Contents
- [GitHub Pages](#github-pages)
- [Netlify](#netlify)
- [Vercel](#vercel)
- [Custom Domain Setup](#custom-domain-setup)
- [Performance Optimization](#performance-optimization)

---

## GitHub Pages

GitHub Pages is a free hosting service perfect for static websites.

### Step 1: Prepare Your Repository

1. Ensure your code is pushed to GitHub:
```bash
git init
git add .
git commit -m "Initial commit: Interactive 3D CV"
git branch -M main
git remote add origin https://github.com/alaser/interactive-cv.git
git push -u origin main
```

### Step 2: Install gh-pages Package

```bash
npm install --save-dev gh-pages
```

### Step 3: Update package.json

Add these scripts to your `package.json`:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

### Step 4: Update vite.config.js

Set the correct base path:
```javascript
export default defineConfig({
  base: '/interactive-cv/', // Replace with your repo name
  // ... rest of config
});
```

### Step 5: Deploy

```bash
npm run deploy
```

### Step 6: Configure GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** > **Pages**
3. Under **Source**, select `gh-pages` branch
4. Click **Save**
5. Your site will be available at: `https://alaser.github.io/interactive-cv/`

### Updating Your Site

Simply run `npm run deploy` whenever you want to update the live site.

---

## Netlify

Netlify offers continuous deployment with automatic builds from your Git repository.

### Method 1: Netlify CLI

1. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Login to Netlify**
```bash
netlify login
```

3. **Initialize and Deploy**
```bash
netlify init
```

Follow the prompts:
- Create & configure a new site
- Build command: `npm run build`
- Publish directory: `dist`

4. **Deploy**
```bash
netlify deploy --prod
```

### Method 2: Netlify Web Interface

1. **Push your code to GitHub**

2. **Go to Netlify Dashboard**
   - Visit [netlify.com](https://netlify.com)
   - Click "Add new site" > "Import an existing project"

3. **Connect to Git Provider**
   - Choose GitHub
   - Authorize Netlify
   - Select your repository

4. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy site"

### Netlify Configuration File

Create `netlify.toml` in your project root:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "18"
```

### Custom Domain on Netlify

1. Go to **Site settings** > **Domain management**
2. Click **Add custom domain**
3. Follow DNS configuration instructions
4. Enable HTTPS (automatic with Let's Encrypt)

---

## Vercel

Vercel provides excellent performance and automatic deployments.

### Method 1: Vercel CLI

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
vercel
```

Follow the prompts to configure your project.

3. **Deploy to Production**
```bash
vercel --prod
```

### Method 2: Vercel Web Interface

1. **Push code to GitHub**

2. **Import Project**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New" > "Project"
   - Import your GitHub repository

3. **Configure Project**
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Click "Deploy"

### Vercel Configuration File

Create `vercel.json`:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

---

## Custom Domain Setup

### Purchasing a Domain

Recommended registrars:
- [Namecheap](https://namecheap.com)
- [Google Domains](https://domains.google)
- [Cloudflare](https://cloudflare.com)

### DNS Configuration

#### For GitHub Pages

Add these DNS records:
```
Type: A
Name: @
Value: 185.199.108.153

Type: A
Name: @
Value: 185.199.109.153

Type: A
Name: @
Value: 185.199.110.153

Type: A
Name: @
Value: 185.199.111.153

Type: CNAME
Name: www
Value: alaser.github.io
```

#### For Netlify

```
Type: CNAME
Name: @
Value: your-site-name.netlify.app

Type: CNAME
Name: www
Value: your-site-name.netlify.app
```

#### For Vercel

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### SSL/HTTPS Setup

All three platforms provide free SSL certificates:
- **GitHub Pages**: Automatic with custom domains
- **Netlify**: Automatic with Let's Encrypt
- **Vercel**: Automatic with Let's Encrypt

---

## Performance Optimization

### Before Deployment

1. **Optimize Assets**
```bash
# Install image optimization tools
npm install --save-dev vite-plugin-imagemin
```

2. **Enable Compression**

Update `vite.config.js`:
```javascript
import { defineConfig } from 'vite';
import { compression } from 'vite-plugin-compression';

export default defineConfig({
  plugins: [
    compression({
      algorithm: 'gzip',
      ext: '.gz'
    })
  ]
});
```

3. **Analyze Bundle Size**
```bash
npm run build -- --mode analyze
```

### CDN Configuration

#### Cloudflare (Recommended)

1. Sign up at [cloudflare.com](https://cloudflare.com)
2. Add your domain
3. Update nameservers at your registrar
4. Enable:
   - Auto Minify (JS, CSS, HTML)
   - Brotli compression
   - HTTP/3
   - Early Hints

### Caching Strategy

Add cache headers in your hosting platform:

**Netlify** (`netlify.toml`):
```toml
[[headers]]
  for = "/*.js"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*.css"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/index.html"
  [headers.values]
    Cache-Control = "public, max-age=0, must-revalidate"
```

**Vercel** (`vercel.json`):
```json
{
  "headers": [
    {
      "source": "/(.*).js",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

---

## Monitoring and Analytics

### Google Analytics

Add to `index.html` before `</head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Vercel Analytics

```bash
npm install @vercel/analytics
```

Add to `main.js`:
```javascript
import { inject } from '@vercel/analytics';
inject();
```

---

## Troubleshooting

### Issue: 404 on Refresh

**Solution**: Configure redirects to handle SPA routing.

**GitHub Pages**: Add `404.html` that redirects to `index.html`

**Netlify**: Add to `netlify.toml`:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Issue: Assets Not Loading

**Solution**: Check base path in `vite.config.js` matches your deployment URL.

### Issue: Slow Load Times

**Solution**: 
1. Enable compression
2. Use CDN
3. Optimize images
4. Reduce particle count
5. Enable lazy loading

---

## Continuous Deployment

### GitHub Actions

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

---

## Security Best Practices

1. **Environment Variables**: Never commit sensitive data
2. **HTTPS**: Always use HTTPS in production
3. **CSP Headers**: Add Content Security Policy
4. **CORS**: Configure properly if using external APIs
5. **Dependencies**: Regularly update and audit packages

```bash
npm audit
npm audit fix
```

---

## Post-Deployment Checklist

- [ ] Test on multiple browsers
- [ ] Test on mobile devices
- [ ] Verify all links work
- [ ] Check loading performance
- [ ] Test keyboard navigation
- [ ] Verify analytics tracking
- [ ] Test contact form (if applicable)
- [ ] Check SEO meta tags
- [ ] Verify social media previews
- [ ] Test in incognito/private mode

---

**Need Help?**

Contact: alrawahi.alaser@gmail.com
