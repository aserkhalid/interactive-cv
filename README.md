# Interactive 3D CV - Alaser Al Rawahi

An immersive, interactive 3D curriculum vitae showcasing professional experience, education, and technical skills through cutting-edge web technologies.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Three.js](https://img.shields.io/badge/Three.js-0.160.0-green.svg)
![GSAP](https://img.shields.io/badge/GSAP-3.12.5-brightgreen.svg)

## Features

### 3D Interactive Environment
- **Floating Islands**: Each section of the CV is represented by a 3D floating island with unique colors and animations
- **Dynamic Camera Movement**: Smooth camera transitions between sections with cinematic effects
- **Particle Systems**: Hundreds of animated particles creating an immersive atmosphere
- **Real-time Lighting**: Multiple dynamic point lights that move and create atmospheric effects
- **Interactive Elements**: Click or hover on islands to navigate through different sections

### Visual Effects
- **Glitch Text Animation**: Eye-catching glitch effect on the main title
- **Animated Statistics**: Counter animations that bring numbers to life
- **Gradient Backgrounds**: Beautiful color gradients throughout the interface
- **Smooth Transitions**: GSAP-powered animations for seamless user experience
- **Responsive Design**: Fully responsive layout that works on all devices

### Navigation
- **Multiple Input Methods**:
  - Click navigation buttons
  - Click on 3D islands directly
  - Use arrow keys (Left/Right)
  - Mouse wheel scrolling
  - Touch gestures on mobile devices

### Content Sections
1. **Home**: Introduction with animated statistics
2. **Education**: Timeline view of academic journey
3. **Skills**: Comprehensive technical skills with visual progress bars
4. **Experience**: Professional work history with detailed descriptions
5. **Projects**: Featured projects with technology badges
6. **Contact**: Complete contact information and social links

## Technologies Used

### Core Technologies
- **Three.js** (v0.160.0): 3D graphics rendering
- **GSAP** (v3.12.5): Advanced animations
- **Vite** (v5.0.11): Fast build tool and development server
- **Vanilla JavaScript**: No framework dependencies for optimal performance

### 3D Graphics Features
- WebGL rendering with anti-aliasing
- Shadow mapping for realistic lighting
- Raycasting for mouse interaction
- Custom shader materials
- Procedural geometry generation
- Texture mapping with canvas-generated textures

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**
```bash
git clone https://github.com/alaser/interactive-cv.git
cd interactive-cv
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

4. **Build for production**
```bash
npm run build
```

The optimized build will be in the `dist` folder.

5. **Preview production build**
```bash
npm run preview
```

## Project Structure

```
interactive-cv/
├── index.html          # Main HTML file with content structure
├── style.css           # Complete styling and animations
├── main.js             # Three.js scene and interaction logic
├── package.json        # Project dependencies and scripts
├── README.md           # This file
├── .gitignore          # Git ignore rules
└── dist/               # Production build (generated)
```

## Customization Guide

### Updating Personal Information

#### Contact Details
Edit the contact section in `index.html` (lines 350-390):
```html
<a href="mailto:your.email@example.com">your.email@example.com</a>
<a href="tel:+1234567890">+1 234 567 890</a>
```

#### Social Links
Update GitHub and LinkedIn URLs in `index.html`:
```html
<a href="https://github.com/yourusername" target="_blank">
<a href="https://linkedin.com/in/yourusername" target="_blank">
```

### Modifying Colors

Edit CSS variables in `style.css` (lines 8-16):
```css
:root {
    --primary-color: #00ff88;    /* Main accent color */
    --secondary-color: #0088ff;  /* Secondary accent */
    --accent-color: #ff0088;     /* Tertiary accent */
    --bg-dark: #0a0a0f;          /* Background color */
}
```

### Adjusting 3D Scene

Modify island positions and colors in `main.js` (lines 40-47):
```javascript
const sections = [
    { name: 'Home', color: 0x00ff88, position: [0, 0, 0] },
    // Add or modify sections here
];
```

### Adding New Sections

1. Add a new navigation button in `index.html`
2. Create a new content section with matching `data-section` attribute
3. Add a new island configuration in `main.js`
4. Update the sections array with the new section details

## Performance Optimization

### Implemented Optimizations
- Efficient geometry instancing
- Texture reuse and caching
- Optimized particle systems
- Throttled scroll and mouse events
- Lazy loading of 3D assets
- Minimized draw calls
- Shadow map optimization

### Performance Tips
- The application runs at 60 FPS on modern hardware
- Reduce particle count for lower-end devices
- Disable shadows on mobile devices
- Use lower resolution textures if needed

## Browser Compatibility

### Supported Browsers
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Opera 76+

### Requirements
- WebGL 2.0 support
- ES6+ JavaScript support
- Hardware acceleration enabled

## Deployment

### GitHub Pages

1. **Build the project**
```bash
npm run build
```

2. **Deploy to GitHub Pages**
```bash
# Install gh-pages
npm install -g gh-pages

# Deploy
gh-pages -d dist
```

3. **Configure GitHub Pages**
- Go to repository Settings > Pages
- Select `gh-pages` branch
- Save and wait for deployment

### Netlify

1. **Connect your repository to Netlify**
2. **Configure build settings**:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. **Deploy**

### Vercel

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
vercel
```

## Accessibility

### Implemented Features
- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- High contrast color scheme
- Readable font sizes
- Focus indicators

### Keyboard Shortcuts
- `Arrow Left`: Navigate to previous section
- `Arrow Right`: Navigate to next section
- `Tab`: Navigate through interactive elements
- `Enter`: Activate focused element

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Guidelines
1. Follow existing code style
2. Test on multiple browsers
3. Optimize for performance
4. Update documentation
5. Add comments for complex logic

## License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2024 Alaser Al Rawahi

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Contact

**Alaser Al Rawahi**
- Email: alrawahi.alaser@gmail.com
- Phone: +33 7 54 32 36 55
- Location: Nice, France
- LinkedIn: [linkedin.com/in/alaser](https://linkedin.com/in/alaser)
- GitHub: [github.com/alaser](https://github.com/alaser)

## Acknowledgments

- **Three.js**: Amazing 3D library
- **GSAP**: Powerful animation library
- **Vite**: Lightning-fast build tool
- **Government of Oman**: For the scholarship opportunity

## Future Enhancements

### Planned Features
- [ ] VR/AR support for immersive experience
- [ ] Voice navigation
- [ ] Multi-language support (Arabic, French, English)
- [ ] Dark/Light theme toggle
- [ ] Downloadable PDF version
- [ ] Interactive project demos
- [ ] Blog integration
- [ ] Analytics dashboard
- [ ] Custom cursor effects
- [ ] Sound effects and background music

### Technical Improvements
- [ ] Progressive Web App (PWA) support
- [ ] Offline functionality
- [ ] Advanced shader effects
- [ ] Physics simulation
- [ ] AI-powered chatbot
- [ ] Real-time collaboration features

## Troubleshooting

### Common Issues

**Issue**: Black screen on load
- **Solution**: Check browser console for WebGL errors. Ensure hardware acceleration is enabled.

**Issue**: Low frame rate
- **Solution**: Reduce particle count in `main.js`. Disable shadows for better performance.

**Issue**: Navigation not working
- **Solution**: Clear browser cache and reload. Check JavaScript console for errors.

**Issue**: Build fails
- **Solution**: Delete `node_modules` and `package-lock.json`, then run `npm install` again.

### Getting Help
- Open an issue on GitHub
- Contact via email: alrawahi.alaser@gmail.com
- Check browser console for error messages

---

**Made with passion and code by Alaser Al Rawahi**

*This CV represents not just my experience, but my commitment to creating exceptional digital experiences.*
