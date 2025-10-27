# Customization Guide

This guide will help you customize the Interactive 3D CV to match your personal brand and preferences.

## Table of Contents
- [Personal Information](#personal-information)
- [Colors and Themes](#colors-and-themes)
- [3D Scene Customization](#3d-scene-customization)
- [Content Sections](#content-sections)
- [Animations](#animations)
- [Typography](#typography)
- [Adding New Features](#adding-new-features)

---

## Personal Information

### Contact Details

**Location**: `index.html` (Contact Section, lines 350-390)

```html
<!-- Email -->
<a href="mailto:your.email@example.com">your.email@example.com</a>

<!-- Phone -->
<a href="tel:+1234567890">+1 234 567 890</a>

<!-- Location -->
<span>Your City, Your Country</span>

<!-- LinkedIn -->
<a href="https://linkedin.com/in/yourusername" target="_blank">
  linkedin.com/in/yourusername
</a>

<!-- GitHub -->
<a href="https://github.com/yourusername" target="_blank">
  github.com/in/yourusername
</a>
```

### Hero Section

**Location**: `index.html` (lines 60-90)

```html
<!-- Name -->
<h1 class="glitch" data-text="YOUR NAME">YOUR NAME</h1>

<!-- Subtitle -->
<p class="hero-subtitle">Your Title | Your Specialty | Your Passion</p>

<!-- Statistics -->
<div class="stat-item">
  <span class="stat-number" data-target="15">0</span>
  <span class="stat-label">Your Metric</span>
</div>
```

### Navigation Brand

**Location**: `index.html` (lines 30-35)

```html
<div class="nav-brand">
  <span class="nav-name">YOUR NAME</span>
  <span class="nav-title">Your Professional Title</span>
</div>
```

---

## Colors and Themes

### Primary Color Scheme

**Location**: `style.css` (lines 8-16)

```css
:root {
    --primary-color: #00ff88;      /* Main accent - Green */
    --secondary-color: #0088ff;    /* Secondary - Blue */
    --accent-color: #ff0088;       /* Tertiary - Pink */
    --bg-dark: #0a0a0f;            /* Dark background */
    --bg-darker: #050508;          /* Darker background */
    --text-light: #ffffff;         /* Light text */
    --text-gray: #a0a0a0;          /* Gray text */
    --card-bg: rgba(20, 20, 30, 0.8);
    --card-border: rgba(0, 255, 136, 0.2);
}
```

### Color Presets

#### Cyberpunk Theme
```css
:root {
    --primary-color: #ff00ff;
    --secondary-color: #00ffff;
    --accent-color: #ffff00;
}
```

#### Ocean Theme
```css
:root {
    --primary-color: #00d4ff;
    --secondary-color: #0066ff;
    --accent-color: #00ffaa;
}
```

#### Sunset Theme
```css
:root {
    --primary-color: #ff6b35;
    --secondary-color: #f7931e;
    --accent-color: #c1292e;
}
```

#### Matrix Theme
```css
:root {
    --primary-color: #00ff00;
    --secondary-color: #00cc00;
    --accent-color: #009900;
}
```

### 3D Island Colors

**Location**: `main.js` (lines 40-47)

```javascript
const sections = [
    { name: 'Home', color: 0x00ff88, position: [0, 0, 0] },
    { name: 'Education', color: 0x0088ff, position: [8, 2, -5] },
    { name: 'Skills', color: 0xff0088, position: [-8, -2, -5] },
    { name: 'Experience', color: 0xffaa00, position: [8, -3, -10] },
    { name: 'Projects', color: 0x00ffff, position: [-8, 1, -10] },
    { name: 'Contact', color: 0xff00ff, position: [0, -1, -15] }
];
```

**Color Format**: Hexadecimal (0xRRGGBB)
- `0x00ff88` = Green
- `0x0088ff` = Blue
- `0xff0088` = Pink

---

## 3D Scene Customization

### Island Positions

**Location**: `main.js` (lines 40-47)

```javascript
// Format: [x, y, z]
// x: left (-) to right (+)
// y: down (-) to up (+)
// z: far (-) to near (+)

position: [8, 2, -5]  // Right, slightly up, medium distance
```

### Island Sizes

**Location**: `main.js` (line 38)

```javascript
// Change dimensions [width, height, depth]
const islandGeometry = new THREE.BoxGeometry(3, 0.5, 3);

// Larger islands
const islandGeometry = new THREE.BoxGeometry(5, 0.8, 5);

// Smaller islands
const islandGeometry = new THREE.BoxGeometry(2, 0.3, 2);
```

### Particle Count

**Location**: `main.js` (line 87)

```javascript
// Per island particles
const particleCount = 50;  // Default

// More particles (may impact performance)
const particleCount = 100;

// Fewer particles (better performance)
const particleCount = 25;
```

**Location**: `main.js` (line 347)

```javascript
// Background particles
const particleCount = 200;  // Default
```

### Camera Settings

**Location**: `main.js` (lines 8-10)

```javascript
// Field of view, aspect ratio, near, far
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

// Wider field of view
const camera = new THREE.PerspectiveCamera(90, window.innerWidth / window.innerHeight, 0.1, 1000);

// Narrower field of view (more zoomed in)
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
```

### Lighting

**Location**: `main.js` (lines 19-31)

```javascript
// Ambient light intensity
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);

// Point light colors and intensity
const pointLight1 = new THREE.PointLight(0x00ff88, 2, 100);
const pointLight2 = new THREE.PointLight(0x0088ff, 2, 100);
const pointLight3 = new THREE.PointLight(0xff0088, 1.5, 100);

// Brighter scene
const ambientLight = new THREE.AmbientLight(0xffffff, 1.0);

// Dimmer scene
const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
```

### Central 3D Object

**Location**: `main.js` (lines 117-120)

Replace the icosahedron with different shapes:

```javascript
// Sphere
const centralGeometry = new THREE.SphereGeometry(2, 32, 32);

// Torus
const centralGeometry = new THREE.TorusGeometry(2, 0.5, 16, 100);

// Octahedron
const centralGeometry = new THREE.OctahedronGeometry(2);

// Custom shape
const centralGeometry = new THREE.DodecahedronGeometry(2);
```

---

## Content Sections

### Education Timeline

**Location**: `index.html` (lines 100-170)

```html
<div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
        <span class="timeline-date">2025 - 2027</span>
        <h3>University Name</h3>
        <p class="timeline-degree">Degree Name</p>
        <div class="timeline-tags">
            <span class="tag">Subject 1</span>
            <span class="tag">Subject 2</span>
        </div>
    </div>
</div>
```

### Skills Section

**Location**: `index.html` (lines 180-250)

```html
<!-- Programming Language -->
<div class="skill-item" data-level="90">
    <span class="skill-name">Language Name</span>
    <div class="skill-bar">
        <div class="skill-progress" style="width: 90%"></div>
    </div>
</div>

<!-- Tool/Technology -->
<div class="tech-item">Tool Name</div>

<!-- Language Proficiency -->
<div class="language-item">
    <span class="lang-name">Language</span>
    <span class="lang-level">Level</span>
</div>
```

### Projects

**Location**: `index.html` (lines 300-340)

```html
<div class="project-card">
    <div class="project-icon blockchain-icon"></div>
    <h3>Project Name</h3>
    <div class="project-tech">
        <span class="tech-badge">Tech 1</span>
        <span class="tech-badge">Tech 2</span>
    </div>
    <p class="project-description">
        Project description goes here...
    </p>
    <div class="project-highlights">
        <span class="highlight">Feature 1</span>
        <span class="highlight">Feature 2</span>
    </div>
</div>
```

### Project Icons

**Location**: `style.css` (lines 850-870)

```css
.blockchain-icon {
    background: linear-gradient(135deg, #00ff88, #0088ff);
}

.your-custom-icon {
    background: linear-gradient(135deg, #yourcolor1, #yourcolor2);
    box-shadow: 0 0 20px rgba(your, colors, here, 0.5);
}
```

---

## Animations

### Animation Speed

**Location**: `main.js` (lines 295-300)

```javascript
// Rotation speed
centralMesh.rotation.x = elapsedTime * 0.2;  // Slower: 0.1, Faster: 0.4
centralMesh.rotation.y = elapsedTime * 0.3;

// Floating speed
island.position.y = island.userData.originalY + Math.sin(elapsedTime + index) * 0.3;
```

### Camera Transition Speed

**Location**: `main.js` (lines 218-224)

```javascript
gsap.to(camera.position, {
    x: targetPos.x,
    y: targetPos.y,
    z: targetPos.z + 8,
    duration: 2,        // Slower: 3, Faster: 1
    ease: 'power2.inOut'
});
```

### Glitch Effect

**Location**: `style.css` (lines 350-380)

```css
/* Disable glitch effect */
.glitch {
    animation: none;
}

/* Faster glitch */
.glitch {
    animation: glitch 500ms infinite;
}

/* Slower glitch */
.glitch {
    animation: glitch 1000ms infinite;
}
```

### Loading Animation

**Location**: `main.js` (lines 270-285)

```javascript
// Faster loading
setTimeout(updateLoading, 50);  // Default: 100

// Slower loading
setTimeout(updateLoading, 200);
```

---

## Typography

### Font Family

**Location**: `style.css` (line 18)

```css
body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* Custom Google Font */
@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap');

body {
    font-family: 'Roboto', sans-serif;
}
```

### Font Sizes

**Location**: `style.css`

```css
/* Hero Title */
.glitch {
    font-size: 72px;  /* Larger: 96px, Smaller: 48px */
}

/* Section Titles */
.section-title {
    font-size: 48px;  /* Larger: 64px, Smaller: 36px */
}

/* Body Text */
body {
    font-size: 16px;  /* Larger: 18px, Smaller: 14px */
}
```

---

## Adding New Features

### Add a New Section

1. **Add Navigation Button** (`index.html`):
```html
<button class="nav-btn" data-section="6">
    <span class="nav-icon">&#x2728;</span>
    <span>New Section</span>
</button>
```

2. **Add Content Section** (`index.html`):
```html
<div class="content-section" data-section="6">
    <div class="section-content">
        <h2 class="section-title">New Section Title</h2>
        <!-- Your content here -->
    </div>
</div>
```

3. **Add 3D Island** (`main.js`):
```javascript
const sections = [
    // ... existing sections
    { name: 'NewSection', color: 0xaabbcc, position: [5, 0, -20] }
];
```

### Add Social Media Links

**Location**: `index.html` (Hero Actions section)

```html
<a href="https://twitter.com/yourusername" target="_blank" class="hero-btn">
    <span>Twitter</span>
</a>

<a href="https://instagram.com/yourusername" target="_blank" class="hero-btn">
    <span>Instagram</span>
</a>
```

### Add Download CV Button

```html
<a href="/path/to/your-cv.pdf" download class="hero-btn">
    <span>Download PDF CV</span>
</a>
```

### Add Custom Cursor

**Location**: `style.css`

```css
body {
    cursor: none;
}

/* Create custom cursor */
.custom-cursor {
    width: 20px;
    height: 20px;
    border: 2px solid var(--primary-color);
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 10000;
    transition: transform 0.2s;
}
```

**Location**: `main.js`

```javascript
// Add cursor element
const cursor = document.createElement('div');
cursor.className = 'custom-cursor';
document.body.appendChild(cursor);

// Track mouse
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});
```

---

## Advanced Customization

### Custom Shaders

For advanced users, you can add custom GLSL shaders:

```javascript
const shaderMaterial = new THREE.ShaderMaterial({
    vertexShader: `
        varying vec2 vUv;
        void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
    `,
    fragmentShader: `
        varying vec2 vUv;
        uniform float time;
        void main() {
            gl_FragColor = vec4(vUv.x, vUv.y, sin(time), 1.0);
        }
    `,
    uniforms: {
        time: { value: 0 }
    }
});
```

### Post-Processing Effects

Install and use post-processing:

```bash
npm install postprocessing
```

```javascript
import { EffectComposer } from 'postprocessing';
// Add bloom, glitch, or other effects
```

---

## Testing Your Changes

1. **Start development server**:
```bash
npm run dev
```

2. **Test in multiple browsers**:
   - Chrome
   - Firefox
   - Safari
   - Edge

3. **Test responsive design**:
   - Desktop (1920x1080)
   - Tablet (768x1024)
   - Mobile (375x667)

4. **Performance check**:
   - Open DevTools
   - Check FPS (should be 60)
   - Monitor memory usage

---

## Need Help?

If you need assistance with customization:
- Open an issue on GitHub
- Email: alrawahi.alaser@gmail.com
- Check the main README.md for more information

---

**Happy Customizing!**
