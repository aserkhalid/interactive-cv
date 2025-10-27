@echo off
echo ========================================
echo Interactive 3D CV - Setup Script
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo After installation, restart this script.
    echo.
    pause
    exit /b 1
)

REM Display Node.js version
echo [INFO] Node.js version:
node --version
echo.

REM Display npm version
echo [INFO] npm version:
npm --version
echo.

REM Install dependencies
echo [STEP 1/3] Installing dependencies...
echo This may take a few minutes...
echo.
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Failed to install dependencies!
    echo Try running: npm cache clean --force
    echo Then run this script again.
    pause
    exit /b 1
)

echo.
echo [SUCCESS] Dependencies installed successfully!
echo.

REM Build the project
echo [STEP 2/3] Building the project...
echo.
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [WARNING] Build failed, but you can still run in development mode.
    echo.
)

echo.
echo [STEP 3/3] Setup complete!
echo.
echo ========================================
echo Next Steps:
echo ========================================
echo.
echo 1. Start development server:
echo    npm run dev
echo.
echo 2. Open your browser to:
echo    http://localhost:5173
echo.
echo 3. Customize your CV:
echo    - Edit index.html for content
echo    - Edit style.css for colors
echo    - See CUSTOMIZATION.md for details
echo.
echo 4. Deploy when ready:
echo    - See DEPLOYMENT.md for instructions
echo.
echo ========================================
echo.
echo Would you like to start the development server now? (Y/N)
set /p START_SERVER=

if /i "%START_SERVER%"=="Y" (
    echo.
    echo Starting development server...
    echo Press Ctrl+C to stop the server when done.
    echo.
    call npm run dev
) else (
    echo.
    echo You can start the server later by running: npm run dev
    echo.
)

pause
