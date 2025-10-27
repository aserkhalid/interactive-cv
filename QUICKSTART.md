# Quick Start Guide

Get your Interactive 3D CV running in minutes!

## Prerequisites

Before you begin, ensure you have:
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- A modern web browser (Chrome, Firefox, Safari, or Edge)

### Check if Node.js is installed

Open your terminal/command prompt and run:
```bash
node --version
npm --version
```

If you see version numbers, you're ready to go! If not, install Node.js first.

---

## Installation Steps

### 1. Navigate to the project directory

```bash
cd c:\Users\aser\Desktop\PP\CV
```

### 2. Install dependencies

```bash
npm install
```

This will install:
- Three.js (3D graphics library)
- GSAP (animation library)
- Vite (development server and build tool)

**Expected output:**
```
added 50 packages, and audited 51 packages in 10s
```

### 3. Start the development server

```bash
npm run dev
```

**Expected output:**
```
  VITE v5.0.11  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

### 4. Open in your browser

The application will automatically open at: **http://localhost:5173/**

If it doesn't open automatically, click the link or manually navigate to it.

---

## What You Should See

1. **Loading Screen**: A terminal-style loading animation
2. **3D Scene**: Floating islands with particles and lighting effects
3. **Navigation**: Top navigation bar with section buttons
4. **Interactive Elements**: Hover over islands, click to navigate

---

## Navigation Controls

- **Mouse**: Move to create parallax effect
- **Click**: Click islands or navigation buttons to switch sections
- **Scroll**: Scroll wheel to navigate between sections
- **Keyboard**: Use Arrow Left/Right keys
- **Hover**: Hover over islands for elevation effect

---

## Project Structure

```
CV/
├── index.html          # Main HTML structure
├── style.css           # All styling and animations
├── main.js             # Three.js 3D scene and interactions
├── package.json        # Project dependencies
├── vite.config.js      # Build configuration
├── README.md           # Full documentation
├── DEPLOYMENT.md       # Deployment instructions
├── CUSTOMIZATION.md    # Customization guide
└── QUICKSTART.md       # This file
```

---

## Common Commands

### Development
```bash
npm run dev          # Start development server
```

### Production Build
```bash
npm run build        # Create optimized production build
```

### Preview Production Build
```bash
npm run preview      # Preview the production build locally
```

### Clean Install
```bash
rm -rf node_modules package-lock.json
npm install          # Fresh installation
```

---

## Troubleshooting

### Issue: npm not recognized

**Problem**: `npm: The term 'npm' is not recognized...`

**Solution**: 
1. Install Node.js from [nodejs.org](https://nodejs.org/)
2. Restart your terminal/command prompt
3. Verify installation: `node --version`

### Issue: Port 5173 already in use

**Problem**: `Port 5173 is already in use`

**Solution**:
```bash
# Kill the process using port 5173
# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID_NUMBER> /F

# Or use a different port:
npm run dev -- --port 3000
```

### Issue: Black screen on load

**Problem**: Page loads but shows only black screen

**Solution**:
1. Open browser DevTools (F12)
2. Check Console for errors
3. Ensure WebGL is supported: Visit [get.webgl.org](https://get.webgl.org/)
4. Try a different browser
5. Update graphics drivers

### Issue: Slow performance

**Problem**: Low FPS or laggy animations

**Solution**:
1. Reduce particle count in `main.js`:
   ```javascript
   const particleCount = 25;  // Reduce from 50
   ```
2. Disable shadows:
   ```javascript
   renderer.shadowMap.enabled = false;
   ```
3. Close other browser tabs
4. Update graphics drivers

### Issue: Dependencies not installing

**Problem**: Errors during `npm install`

**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Delete and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## Next Steps

### 1. Customize Your CV

Edit `index.html` to add your personal information:
- Contact details
- Education history
- Work experience
- Projects
- Skills

See **CUSTOMIZATION.md** for detailed instructions.

### 2. Change Colors

Edit `style.css` to modify the color scheme:
```css
:root {
    --primary-color: #00ff88;    /* Your color */
    --secondary-color: #0088ff;  /* Your color */
    --accent-color: #ff0088;     /* Your color */
}
```

### 3. Deploy Your CV

When ready to publish:
1. Build for production: `npm run build`
2. Deploy to hosting platform (see **DEPLOYMENT.md**)
3. Share your unique CV URL!

---

## Features Overview

### 3D Graphics
- ✓ Floating islands for each CV section
- ✓ Dynamic particle systems
- ✓ Real-time lighting effects
- ✓ Interactive 3D objects
- ✓ Smooth camera transitions

### Animations
- ✓ Glitch text effect
- ✓ Counter animations
- ✓ Smooth page transitions
- ✓ Hover effects
- ✓ Loading animations

### Interactivity
- ✓ Mouse parallax
- ✓ Click navigation
- ✓ Keyboard shortcuts
- ✓ Scroll navigation
- ✓ Responsive design

### Content
- ✓ Education timeline
- ✓ Skills visualization
- ✓ Project showcase
- ✓ Experience cards
- ✓ Contact information

---

## Performance Tips

### For Best Performance:
1. Use Chrome or Edge (best WebGL support)
2. Enable hardware acceleration in browser settings
3. Close unnecessary browser tabs
4. Use a dedicated graphics card if available
5. Keep graphics drivers updated

### Browser Settings:
**Chrome**: Settings > System > Use hardware acceleration when available ✓

**Firefox**: Settings > General > Performance > Use hardware acceleration when available ✓

---

## Development Tips

### Hot Reload
Vite provides instant hot module replacement (HMR). Changes to your code will automatically reflect in the browser without a full page reload.

### Browser DevTools
- **F12**: Open DevTools
- **Console**: View logs and errors
- **Network**: Monitor asset loading
- **Performance**: Check FPS and memory usage

### Code Editor
Recommended editors:
- **VS Code** (with extensions: Vite, Three.js Snippets)
- **WebStorm**
- **Sublime Text**

---

## Getting Help

### Documentation
- **README.md**: Complete project documentation
- **CUSTOMIZATION.md**: How to customize everything
- **DEPLOYMENT.md**: Deployment to various platforms

### Support
- **Email**: alrawahi.alaser@gmail.com
- **GitHub Issues**: Report bugs or request features
- **LinkedIn**: [linkedin.com/in/alaser](https://linkedin.com/in/alaser)

### Resources
- [Three.js Documentation](https://threejs.org/docs/)
- [GSAP Documentation](https://greensock.com/docs/)
- [Vite Documentation](https://vitejs.dev/)

---

## Checklist

Before deploying, ensure you've:
- [ ] Updated all personal information
- [ ] Customized colors to match your brand
- [ ] Added your projects and experience
- [ ] Tested on multiple browsers
- [ ] Tested on mobile devices
- [ ] Optimized images (if any)
- [ ] Updated social media links
- [ ] Tested all navigation methods
- [ ] Checked for console errors
- [ ] Built production version (`npm run build`)

---

## What's Next?

1. **Customize**: Make it yours! Update content and colors
2. **Test**: Ensure everything works on different devices
3. **Deploy**: Publish to GitHub Pages, Netlify, or Vercel
4. **Share**: Add the URL to your resume and LinkedIn
5. **Maintain**: Keep your CV updated with new experiences

---

**Congratulations!** You now have an impressive interactive 3D CV that will make you stand out from the crowd!

---

**Created by Alaser Al Rawahi**
*Software Developer | Problem Solver | Tech Enthusiast*
