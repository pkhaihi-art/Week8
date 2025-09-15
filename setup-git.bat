@echo off
echo ========================================
echo    E-commerce App - Git Setup Script
echo ========================================
echo.

echo [1/4] Initializing Git repository...
git init
if %errorlevel% neq 0 (
    echo ERROR: Failed to initialize Git repository
    pause
    exit /b 1
)

echo [2/4] Adding all files to Git...
git add .
if %errorlevel% neq 0 (
    echo ERROR: Failed to add files to Git
    pause
    exit /b 1
)

echo [3/4] Creating initial commit...
git commit -m "Initial commit: E-commerce app with favorites, view history, and product stats"
if %errorlevel% neq 0 (
    echo ERROR: Failed to create initial commit
    pause
    exit /b 1
)

echo [4/4] Git repository initialized successfully!
echo.
echo Next steps:
echo 1. Create a new repository on GitHub
echo 2. Copy the repository URL
echo 3. Run: git remote add origin YOUR_REPO_URL
echo 4. Run: git push -u origin main
echo.
echo For detailed instructions, see GIT_SETUP.md
echo.
pause
