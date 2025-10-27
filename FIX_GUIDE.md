# How to Fix and Run the CV

## Problem
You're opening `index.html` directly in the browser instead of running the development server. This causes:
- No 3D objects appearing
- JavaScript modules not loading
- Features not working

## Solution

### Option 1: Use the Batch File (EASIEST)

1. **Double-click** `START.bat` in the CV folder
2. Wait for the server to start
3. Browser will open automatically at `http://localhost:5173`

### Option 2: Manual Command

1. Open Command Prompt in the CV folder
2. Run: `npm run dev`
3. Open browser to `http://localhost:5173`

### Option 3: Install Node.js First (If START.bat doesn't work)

1. Go to https://nodejs.org/
2. Download and install Node.js LTS version
3. Restart your computer
4. Then use Option 1 or Option 2

## How to Know It's Working

When the dev server is running, you'll see:
```
VITE v5.0.11  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

## Important Notes

- **DO NOT** open `index.html` directly by double-clicking it
- **ALWAYS** use the dev server (START.bat or npm run dev)
- The server must be running for the CV to work
- Keep the Command Prompt window open while using the CV

## After Starting Server

1. Go to `http://localhost:5173` in your browser
2. You should see:
   - Green planet in the center
   - 6 colored boxes (islands) floating around
   - Navigation bar at top
   - Stats at bottom left
   - Links at bottom right

3. Test features:
   - Hover over colored boxes → cursor changes to pointer
   - Click colored boxes → navigates to sections
   - Press R + move mouse → rotates camera
   - Click navigation buttons → instant navigation
   - Click Education/Skills/etc → scroll through content

## Still Not Working?

1. **Hard refresh**: Press `Ctrl + Shift + R` in browser
2. **Clear cache**: Press `Ctrl + Shift + Delete` → Clear cache
3. **Check console**: Press `F12` → Look for red errors
4. **Restart server**: Close Command Prompt, run START.bat again

## Common Errors

### "npm is not recognized"
- Node.js is not installed
- Install from https://nodejs.org/
- Restart computer after installation

### "Cannot find module"
- Run: `npm install` first
- Then run: `npm run dev`

### Port already in use
- Close other instances of the server
- Or change port in `vite.config.js`

---

**Remember: Always use the dev server, never open index.html directly!**
