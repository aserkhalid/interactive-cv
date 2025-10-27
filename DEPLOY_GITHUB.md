# Deploy to GitHub Pages - Step by Step

## Prerequisites
- GitHub account (free at github.com)
- Git installed on your computer

## Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `interactive-cv` (or any name you want)
3. Description: "Interactive 3D CV built with Three.js"
4. Set to **Public**
5. Click "Create repository"

## Step 2: Initialize Git in Your Project

Open Command Prompt in your CV folder and run:

```bash
git init
git add .
git commit -m "Initial commit - Interactive 3D CV"
```

## Step 3: Connect to GitHub

Replace `yourusername` with your actual GitHub username:

```bash
git remote add origin https://github.com/yourusername/interactive-cv.git
git branch -M main
git push -u origin main
```

## Step 4: Install GitHub Pages Deployment Package

```bash
npm install --save-dev gh-pages
```

## Step 5: Add Deployment Script

The package.json already has the deploy script. Just run:

```bash
npm run build
npm run deploy
```

## Step 6: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings" tab
3. Click "Pages" in left sidebar
4. Under "Source", select branch: `gh-pages`
5. Click "Save"

## Step 7: Access Your Live Site

Your CV will be live at:
```
https://yourusername.github.io/interactive-cv/
```

Wait 2-3 minutes for first deployment to complete.

## Future Updates

Whenever you make changes:

```bash
git add .
git commit -m "Update CV content"
git push origin main
npm run build
npm run deploy
```

Your site will update automatically!

## Custom Domain (Optional)

If you own a domain (like alaser.com):

1. Go to repository Settings > Pages
2. Enter your custom domain
3. Add DNS records at your domain provider:
   - Type: CNAME
   - Name: www
   - Value: yourusername.github.io

## Troubleshooting

### Build fails
```bash
npm install
npm run build
```

### Deploy fails
```bash
npm install --save-dev gh-pages
npm run deploy
```

### Site shows 404
- Wait 5 minutes after first deploy
- Check Settings > Pages shows green checkmark
- Verify branch is set to `gh-pages`

## Your Live URLs

After deployment, share these links:
- GitHub Pages: https://yourusername.github.io/interactive-cv/
- Repository: https://github.com/yourusername/interactive-cv
- LinkedIn: Add to your profile
- Resume: Include the URL

---

**Your interactive CV will be live and accessible worldwide for FREE!**
