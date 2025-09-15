#!/bin/bash

echo "========================================"
echo "   E-commerce App - Git Setup Script"
echo "========================================"
echo

echo "[1/4] Initializing Git repository..."
git init
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to initialize Git repository"
    exit 1
fi

echo "[2/4] Adding all files to Git..."
git add .
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to add files to Git"
    exit 1
fi

echo "[3/4] Creating initial commit..."
git commit -m "Initial commit: E-commerce app with favorites, view history, and product stats"
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to create initial commit"
    exit 1
fi

echo "[4/4] Git repository initialized successfully!"
echo
echo "Next steps:"
echo "1. Create a new repository on GitHub"
echo "2. Copy the repository URL"
echo "3. Run: git remote add origin YOUR_REPO_URL"
echo "4. Run: git push -u origin main"
echo
echo "For detailed instructions, see GIT_SETUP.md"
echo
