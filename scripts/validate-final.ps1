$ErrorActionPreference = "Stop"

Write-Host "Running tests..."
npm test

if ($LASTEXITCODE -ne 0) {
  throw "Tests failed"
}

Write-Host "Running production build..."
npm run build

if ($LASTEXITCODE -ne 0) {
  throw "Build failed"
}

if (-not (Test-Path ".\dist\background.js")) {
  throw "dist/background.js was not generated"
}

if (-not (Test-Path ".\dist\manifest.json")) {
  throw "dist/manifest.json was not generated"
}

Write-Host "Final validation passed."
