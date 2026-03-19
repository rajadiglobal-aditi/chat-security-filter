# Quick Start Script for Chat Security Filter Extension
# This script helps you get started quickly

Write-Host "======================================" -ForegroundColor Cyan
Write-Host "Chat Security Filter - Quick Start" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking prerequisites..." -ForegroundColor Yellow
if (Get-Command node -ErrorAction SilentlyContinue) {
    $nodeVersion = node --version
    Write-Host "✓ Node.js found: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "✗ Node.js not found!" -ForegroundColor Red
    Write-Host "  Please install Node.js 18.x or higher from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Check if npm is installed
if (Get-Command npm -ErrorAction SilentlyContinue) {
    $npmVersion = npm --version
    Write-Host "✓ npm found: $npmVersion" -ForegroundColor Green
} else {
    Write-Host "✗ npm not found!" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Install dependencies
Write-Host "Step 1: Installing dependencies..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Dependencies installed successfully" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to install dependencies" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Compile TypeScript
Write-Host "Step 2: Compiling TypeScript..." -ForegroundColor Yellow
npm run compile
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Compilation successful" -ForegroundColor Green
} else {
    Write-Host "✗ Compilation failed" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "======================================" -ForegroundColor Cyan
Write-Host "Setup Complete! 🎉" -ForegroundColor Green
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "1. Open VS Code: code ." -ForegroundColor White
Write-Host "2. Press F5 to launch Extension Development Host" -ForegroundColor White
Write-Host "3. In the new window, open Chat (Ctrl+Alt+I)" -ForegroundColor White
Write-Host "4. Type: @secure /scan test AWS key AKIAIOSFODNN7EXAMPLE" -ForegroundColor White
Write-Host ""
Write-Host "Available Commands:" -ForegroundColor Yellow
Write-Host "  @secure              - Use security filter" -ForegroundColor White
Write-Host "  @secure /scan        - Scan text for secrets" -ForegroundColor White
Write-Host "  @secure /configure   - View settings" -ForegroundColor White
Write-Host ""
Write-Host "Development Commands:" -ForegroundColor Yellow
Write-Host "  npm run compile      - Compile once" -ForegroundColor White
Write-Host "  npm run watch        - Auto-compile on changes" -ForegroundColor White
Write-Host ""
Write-Host "For detailed instructions, see README.md and DEVELOPMENT.md" -ForegroundColor Cyan
Write-Host ""
