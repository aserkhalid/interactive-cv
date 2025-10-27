import * as THREE from 'three';
import { gsap } from 'gsap';

console.log('🚀 Starting CV application...');

// Scene setup
const canvas = document.getElementById('webgl-canvas');
console.log('Canvas element:', canvas);

if (!canvas) {
    console.error('❌ Canvas element not found!');
}

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a0f); // Dark background so we can see objects
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });

console.log('✅ Three.js initialized');
console.log('Scene:', scene);
console.log('Camera:', camera);
console.log('Renderer:', renderer);

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

// Camera position
camera.position.set(0, 0, 15);
camera.lookAt(0, 0, 0);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 1.0); // Increased from 0.5
scene.add(ambientLight);

const pointLight1 = new THREE.PointLight(0x00ff88, 3, 100); // Increased from 2
pointLight1.position.set(10, 10, 10);
scene.add(pointLight1);

const pointLight2 = new THREE.PointLight(0x0088ff, 3, 100); // Increased from 2
pointLight2.position.set(-10, -10, 10);
scene.add(pointLight2);

const pointLight3 = new THREE.PointLight(0xff0088, 2.5, 100); // Increased from 1.5
pointLight3.position.set(0, 10, -10);
scene.add(pointLight3);

// Create floating islands for each section
const islands = [];
const islandGeometry = new THREE.BoxGeometry(2, 0.8, 2); // Made slightly smaller but taller for better visibility

const sections = [
    { name: 'Home', color: 0x00ff88, position: [0, 0, 0] },
    { name: 'Education', color: 0x0088ff, position: [7, 3, 2] },
    { name: 'Skills', color: 0xff0088, position: [-6, 2, 4] },
    { name: 'Experience', color: 0xffaa00, position: [4, -3, -5] },
    { name: 'Projects', color: 0x00ffff, position: [-5, -2, -3] },
    { name: 'Contact', color: 0xff00ff, position: [2, 4, -6] }
];

sections.forEach((section, index) => {
    const material = new THREE.MeshStandardMaterial({
        color: section.color,
        emissive: section.color,
        emissiveIntensity: 0.3,
        roughness: 0.3,
        metalness: 0.8,
        side: THREE.DoubleSide // Render both sides of faces
    });
    
    const island = new THREE.Mesh(islandGeometry, material);
    island.position.set(...section.position);
    island.castShadow = true;
    island.receiveShadow = true;
    island.userData = { index, originalY: section.position[1] };
    
    scene.add(island);
    islands.push(island);
    
    // Add glowing edges
    const edgesGeometry = new THREE.EdgesGeometry(islandGeometry);
    const edgesMaterial = new THREE.LineBasicMaterial({ color: section.color, linewidth: 2 });
    const edges = new THREE.LineSegments(edgesGeometry, edgesMaterial);
    island.add(edges);
    
    // Add floating particles around each island
    createIslandParticles(island, section.color);
});

console.log('✅ Created', islands.length, 'islands');
console.log('Islands:', islands);
islands.forEach((island, i) => {
    console.log(`Island ${i} (${sections[i].name}):`, island.position, 'Color:', sections[i].color.toString(16));
});

// Create particle system for each island
function createIslandParticles(island, color) {
    const particleCount = 50;
    const positions = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 5;
        positions[i + 1] = (Math.random() - 0.5) * 5;
        positions[i + 2] = (Math.random() - 0.5) * 5;
    }
    
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const particleMaterial = new THREE.PointsMaterial({
        color: color,
        size: 0.05,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
    });
    
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    island.add(particles);
    
    // Animate particles
    gsap.to(particles.rotation, {
        y: Math.PI * 2,
        duration: 20,
        repeat: -1,
        ease: 'none'
    });
}

// Create central 3D model (rotating cube with code texture)
const codeTexture = createCodeTexture();
const centralGeometry = new THREE.IcosahedronGeometry(2, 1);
const centralMaterial = new THREE.MeshStandardMaterial({
    map: codeTexture,
    emissive: 0x00ff88,
    emissiveIntensity: 0.2,
    roughness: 0.4,
    metalness: 0.6,
    wireframe: false
});

const centralMesh = new THREE.Mesh(centralGeometry, centralMaterial);
centralMesh.position.set(0, 0, 0);
scene.add(centralMesh);

// Create wireframe overlay
const wireframeGeometry = new THREE.IcosahedronGeometry(2.1, 1);
const wireframeMaterial = new THREE.MeshBasicMaterial({
    color: 0x00ff88,
    wireframe: true,
    transparent: true,
    opacity: 0.3
});
const wireframeMesh = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
centralMesh.add(wireframeMesh);

// Create code texture
function createCodeTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    
    ctx.fillStyle = '#0a0a0f';
    ctx.fillRect(0, 0, 512, 512);
    
    ctx.font = '12px Courier New';
    ctx.fillStyle = '#00ff88';
    
    const codeLines = [
        'int main() {',
        '  printf("Hello");',
        '  return 0;',
        '}',
        'class CV {',
        '  public:',
        '    void show();',
        '};',
        'def skills():',
        '  return ["C++",',
        '    "Python",',
        '    "Java"]'
    ];
    
    for (let i = 0; i < 20; i++) {
        const line = codeLines[i % codeLines.length];
        ctx.fillText(line, 10, 20 + i * 25);
    }
    
    const texture = new THREE.CanvasTexture(canvas);
    return texture;
}

// Create background stars
const starGeometry = new THREE.BufferGeometry();
const starCount = 1000;
const starPositions = new Float32Array(starCount * 3);

for (let i = 0; i < starCount * 3; i++) {
    starPositions[i] = (Math.random() - 0.5) * 100;
}

starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
const starMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.1,
    transparent: true,
    opacity: 0.8
});

const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

// Create connecting lines from planet to each island (not Home island)
const lineMaterial = new THREE.LineBasicMaterial({
    color: 0x00ff88,
    transparent: true,
    opacity: 0.3
});

// Connect each island (except Home/index 0) to the planet center
for (let i = 1; i < islands.length; i++) {
    const points = [];
    points.push(new THREE.Vector3(0, 0, 0)); // Planet center
    points.push(islands[i].position.clone()); // Island position
    
    const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
    const line = new THREE.Line(lineGeometry, lineMaterial);
    scene.add(line);
    
    console.log(`✅ Connected ${sections[i].name} island to planet`);
}

// Mouse interaction
const mouse = new THREE.Vector2();
const raycaster = new THREE.Raycaster();
let hoveredIsland = null;
let isRotating = false;
let previousMousePosition = { x: 0, y: 0 };
let cameraAngle = 0;
let cameraHeight = 2;
const cameraDistance = 15;

window.addEventListener('mousemove', (event) => {
    // Get canvas bounding rect to account for transform
    const rect = canvas.getBoundingClientRect();
    
    // Calculate mouse position relative to the actual canvas position
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    
    // Rotation mode with R key
    if (isRotating) {
        const deltaX = event.clientX - previousMousePosition.x;
        const deltaY = event.clientY - previousMousePosition.y;
        
        cameraAngle += deltaX * 0.01;
        cameraHeight -= deltaY * 0.05;
        cameraHeight = Math.max(-5, Math.min(10, cameraHeight));
        
        camera.position.x = Math.sin(cameraAngle) * cameraDistance;
        camera.position.z = Math.cos(cameraAngle) * cameraDistance;
        camera.position.y = cameraHeight;
        camera.lookAt(0, 0, 0);
    }
    
    previousMousePosition = {
        x: event.clientX,
        y: event.clientY
    };
});

// R key for rotation mode
window.addEventListener('keydown', (event) => {
    if (event.key === 'r' || event.key === 'R') {
        isRotating = true;
        canvas.style.cursor = 'grabbing';
        console.log('Rotation mode ON - Move mouse to rotate');
    }
});

window.addEventListener('keyup', (event) => {
    if (event.key === 'r' || event.key === 'R') {
        isRotating = false;
        canvas.style.cursor = 'default';
        console.log('Rotation mode OFF');
    }
});

// Mouse wheel zoom (only when NOT hovering over content)
window.addEventListener('wheel', (event) => {
    // Check if hovering over section-content
    const target = event.target;
    const isOverContent = target.closest('.section-content');
    
    if (isOverContent) {
        // Allow natural scrolling in content
        console.log('Scrolling in content panel');
        return;
    }
    
    // Otherwise, zoom the 3D scene
    event.preventDefault();
    
    const zoomSpeed = 0.5;
    const delta = event.deltaY * 0.01;
    
    camera.position.z += delta * zoomSpeed;
    
    // Limit zoom range
    camera.position.z = Math.max(8, Math.min(30, camera.position.z));
    
    console.log('Zoom level:', camera.position.z.toFixed(1));
}, { passive: false });

// Navigation
let currentSection = 0;
const navButtons = document.querySelectorAll('.nav-btn');
const contentSections = document.querySelectorAll('.content-section');

window.navigateToSection = function(index) {
    console.log('🎯 navigateToSection called with index:', index);
    console.log('Current section:', currentSection);
    
    if (index === currentSection) {
        console.log('Already on this section, skipping');
        return;
    }
    
    currentSection = index;
    console.log('New current section:', currentSection);
    
    // Reset rotation mode if active
    if (isRotating) {
        isRotating = false;
        canvas.style.cursor = 'default';
        console.log('Rotation mode disabled for navigation');
    }
    
    // Update nav buttons
    navButtons.forEach((btn, i) => {
        btn.classList.toggle('active', i === index);
    });
    console.log('✅ Nav buttons updated');
    
    // Update content sections
    contentSections.forEach((section, i) => {
        const isActive = i === index;
        section.classList.toggle('active', isActive);
        console.log(`Section ${i} (${sections[i].name}): ${isActive ? 'ACTIVE' : 'inactive'}`);
        
        // Force scrolling to be enabled
        if (isActive) {
            const sectionContent = section.querySelector('.section-content');
            if (sectionContent) {
                // Force scroll properties
                sectionContent.style.overflowY = 'scroll';
                sectionContent.style.height = '80vh';
                sectionContent.style.maxHeight = '80vh';
                
                // Wait for render then check
                setTimeout(() => {
                    console.log(`📏 ${sections[i].name} - Scroll height: ${sectionContent.scrollHeight}px, Client height: ${sectionContent.clientHeight}px`);
                    console.log(`✅ Scrollable: ${sectionContent.scrollHeight > sectionContent.clientHeight ? 'YES' : 'NO - Content too short!'}`);
                    
                    if (sectionContent.scrollHeight <= sectionContent.clientHeight) {
                        console.warn(`⚠️ ${sections[i].name} content is not tall enough to scroll!`);
                    }
                }, 100);
            }
        }
    });
    console.log('✅ Content sections updated');
    
    // Hide stats and links when not on Home section (index 0)
    const statsPanel = document.getElementById('stats-panel');
    const actionLinks = document.getElementById('action-links');
    
    if (index === 0) {
        // Show on Home
        statsPanel.classList.remove('hidden');
        actionLinks.classList.remove('hidden');
        canvas.classList.remove('shifted-left');
    } else {
        // Hide on other sections
        statsPanel.classList.add('hidden');
        actionLinks.classList.add('hidden');
        canvas.classList.add('shifted-left');
    }
    
    // Reset camera to default position (CSS handles the shift)
    gsap.to(camera.position, {
        x: 0,
        y: 0,
        z: 15,
        duration: 2,
        ease: 'power2.inOut',
        onUpdate: () => {
            camera.lookAt(0, 0, 0);
        },
        onComplete: () => {
            camera.lookAt(0, 0, 0);
            console.log('✅ Camera reset, CSS shift applied');
        }
    });
    
    // Highlight selected island
    islands.forEach((island, i) => {
        gsap.to(island.material, {
            emissiveIntensity: i === index ? 0.8 : 0.3,
            duration: 0.5
        });
        
        gsap.to(island.scale, {
            x: i === index ? 1.2 : 1,
            y: i === index ? 1.2 : 1,
            z: i === index ? 1.2 : 1,
            duration: 0.5,
            ease: 'back.out'
        });
    });
    
    // Stats are now static, no animation needed
};

navButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => navigateToSection(index));
});

// Stats animation removed - numbers are static now

// Loading screen
let loadingProgress = 0;
const loadingBar = document.querySelector('.loading-progress');
const loadingPercentage = document.querySelector('.loading-percentage');
const loadingScreen = document.getElementById('loading-screen');

function updateLoading() {
    loadingProgress += Math.random() * 10;
    if (loadingProgress > 100) loadingProgress = 100;
    
    loadingBar.style.width = loadingProgress + '%';
    loadingPercentage.textContent = Math.floor(loadingProgress) + '%';
    
    if (loadingProgress >= 100) {
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    } else {
        setTimeout(updateLoading, 100);
    }
}

updateLoading();

// Animation loop
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    
    const elapsedTime = clock.getElapsedTime();
    
    // Rotate central mesh
    centralMesh.rotation.x = elapsedTime * 0.2;
    centralMesh.rotation.y = elapsedTime * 0.3;
    
    // Animate islands (floating effect)
    islands.forEach((island, index) => {
        island.position.y = island.userData.originalY + Math.sin(elapsedTime + index) * 0.3;
        island.rotation.y = elapsedTime * 0.1;
    });
    
    // Animate lights
    pointLight1.position.x = Math.sin(elapsedTime * 0.5) * 10;
    pointLight1.position.z = Math.cos(elapsedTime * 0.5) * 10;
    
    pointLight2.position.x = Math.cos(elapsedTime * 0.7) * 10;
    pointLight2.position.z = Math.sin(elapsedTime * 0.7) * 10;
    
    // Rotate stars slowly
    stars.rotation.y = elapsedTime * 0.02;
    
    // Raycasting for hover effects (only when not rotating)
    if (!isRotating) {
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(islands, true);
        
        if (intersects.length > 0) {
            let intersected = intersects[0].object;
            
            // Find the island mesh (it might be the mesh itself or a parent)
            while (intersected && intersected.userData.index === undefined && intersected.parent) {
                intersected = intersected.parent;
            }
            
            if (intersected && intersected.userData.index !== undefined) {
                canvas.style.cursor = 'pointer';
                
                if (hoveredIsland !== intersected) {
                    if (hoveredIsland) {
                        gsap.to(hoveredIsland.position, {
                            y: hoveredIsland.userData.originalY,
                            duration: 0.3
                        });
                        gsap.to(hoveredIsland.scale, {
                            x: 1,
                            y: 1,
                            z: 1,
                            duration: 0.3
                        });
                    }
                    hoveredIsland = intersected;
                    gsap.to(hoveredIsland.position, {
                        y: hoveredIsland.userData.originalY + 0.5,
                        duration: 0.3
                    });
                    gsap.to(hoveredIsland.scale, {
                        x: 1.1,
                        y: 1.1,
                        z: 1.1,
                        duration: 0.3
                    });
                }
            } else {
                canvas.style.cursor = 'default';
                if (hoveredIsland) {
                    gsap.to(hoveredIsland.position, {
                        y: hoveredIsland.userData.originalY,
                        duration: 0.3
                    });
                    gsap.to(hoveredIsland.scale, {
                        x: 1,
                        y: 1,
                        z: 1,
                        duration: 0.3
                    });
                    hoveredIsland = null;
                }
            }
        } else {
            canvas.style.cursor = 'default';
            if (hoveredIsland) {
                gsap.to(hoveredIsland.position, {
                    y: hoveredIsland.userData.originalY,
                    duration: 0.3
                });
                gsap.to(hoveredIsland.scale, {
                    x: 1,
                    y: 1,
                    z: 1,
                    duration: 0.3
                });
                hoveredIsland = null;
            }
        }
    }
    
    renderer.render(scene, camera);
}

animate();

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Keyboard navigation
window.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
        navigateToSection(Math.min(currentSection + 1, sections.length - 1));
    } else if (event.key === 'ArrowLeft') {
        navigateToSection(Math.max(currentSection - 1, 0));
    }
});

// Scroll navigation disabled - sections are scrollable

// Create floating particles in the background
function createBackgroundParticles() {
    const particleCount = 200;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 50;
        positions[i + 1] = (Math.random() - 0.5) * 50;
        positions[i + 2] = (Math.random() - 0.5) * 50;
        
        const color = new THREE.Color();
        color.setHSL(Math.random(), 1, 0.5);
        colors[i] = color.r;
        colors[i + 1] = color.g;
        colors[i + 2] = color.b;
    }
    
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const particleMaterial = new THREE.PointsMaterial({
        size: 0.15,
        transparent: true,
        opacity: 0.8,
        vertexColors: true,
        blending: THREE.AdditiveBlending
    });
    
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
    
    // Animate particles
    gsap.to(particles.rotation, {
        y: Math.PI * 2,
        duration: 50,
        repeat: -1,
        ease: 'none'
    });
}

createBackgroundParticles();

// Add click interaction on islands and disable raycasting for particles
islands.forEach((island, index) => {
    island.userData.clickable = true;
    
    // Disable raycasting for child particles so only the box is clickable
    island.children.forEach(child => {
        if (child.type === 'Points' || child.type === 'LineSegments') {
            child.raycast = () => {}; // Disable raycasting
        }
    });
});

// Test: Global click listener
document.addEventListener('click', (event) => {
    console.log('🌍 GLOBAL CLICK detected on:', event.target.tagName, event.target.id || event.target.className);
});

// Click handler for islands
canvas.addEventListener('click', (event) => {
    console.log('🖱️ CANVAS CLICK EVENT FIRED!');
    console.log('Event target:', event.target);
    console.log('Is rotating:', isRotating);
    
    if (isRotating) {
        console.log('Ignoring click - rotation mode active');
        return;
    }
    
    // Recalculate mouse position at click time
    const rect = canvas.getBoundingClientRect();
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    
    console.log('Canvas clicked!');
    console.log('Client X/Y:', event.clientX, event.clientY);
    console.log('Canvas rect:', rect.left, rect.top, rect.width, rect.height);
    console.log('Mouse position:', mouse.x, mouse.y);
    
    raycaster.setFromCamera(mouse, camera);
    // Only check the island meshes themselves, not children
    const intersects = raycaster.intersectObjects(islands, false);
    
    console.log('Total intersects:', intersects.length);
    
    if (intersects.length > 0) {
        const clickedIsland = intersects[0].object;
        console.log('Clicked island:', clickedIsland.userData);
        console.log('Island index:', clickedIsland.userData.index);
        
        if (clickedIsland.userData.index !== undefined) {
            const sectionIndex = clickedIsland.userData.index;
            const sectionName = sections[sectionIndex].name;
            console.log(`✅ Navigating to ${sectionName} (section ${sectionIndex})`);
            console.log('Calling navigateToSection with:', sectionIndex);
            navigateToSection(sectionIndex);
            console.log('Navigation function called');
        } else {
            console.log('❌ Island has no index!');
        }
    } else {
        console.log('❌ No island clicked - try clicking directly on a colored box');
    }
});

// Animate stats numbers from 0 to target
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    const targets = [10, 5, 10]; // Languages, Years, Projects
    const suffixes = ['', '', '+']; // Add + to Projects
    
    statNumbers.forEach((stat, index) => {
        stat.textContent = '0';
        gsap.to({ value: 0 }, {
            value: targets[index],
            duration: 2,
            delay: 0.5,
            ease: 'power2.out',
            onUpdate: function() {
                stat.textContent = Math.floor(this.targets()[0].value) + suffixes[index];
            }
        });
    });
}

// Start stats animation after loading
setTimeout(() => {
    animateStats();
}, 500);

// Help message - show after 3 seconds of inactivity
let inactivityTimer;
const helpMessage = document.getElementById('help-message');

function showHelpMessage() {
    helpMessage.classList.add('visible');
}

function hideHelpMessage() {
    helpMessage.classList.remove('visible');
}

function resetInactivityTimer() {
    // Hide message when user moves
    hideHelpMessage();
    
    // Clear existing timer
    clearTimeout(inactivityTimer);
    
    // Set new timer for 3 seconds
    inactivityTimer = setTimeout(() => {
        showHelpMessage();
    }, 3000);
}

// Listen for user activity
window.addEventListener('mousemove', resetInactivityTimer);
window.addEventListener('mousedown', resetInactivityTimer);
window.addEventListener('keydown', resetInactivityTimer);
window.addEventListener('wheel', resetInactivityTimer);
window.addEventListener('touchstart', resetInactivityTimer);

// Start the timer when page loads
resetInactivityTimer();

console.log('%c🚀 Interactive CV Loaded Successfully! ', 'background: #00ff88; color: #0a0a0f; font-size: 16px; padding: 10px;');
console.log('%cDeveloped by Alaser Al Rawahi', 'color: #00ff88; font-size: 12px;');
console.log('📊 Scene objects:', scene.children.length);
console.log('🎯 Islands count:', islands.length);
console.log('📷 Camera position:', camera.position);
console.log('🎬 Animation loop started');
