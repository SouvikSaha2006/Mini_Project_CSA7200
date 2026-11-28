# SatyaCheck — Windows Setup Script
# Run this in VS Code PowerShell terminal from the backend/ folder
# Right-click terminal → "Run as Administrator" if you get permission errors

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  SatyaCheck Backend — Windows Setup" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

# Step 1: Create virtual environment
Write-Host "[1/5] Creating virtual environment..." -ForegroundColor Yellow
python -m venv venv
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Python not found. Install from python.org" -ForegroundColor Red
    exit 1
}

# Step 2: Activate venv (Windows way)
Write-Host "[2/5] Activating virtual environment..." -ForegroundColor Yellow
& .\venv\Scripts\Activate.ps1
if ($LASTEXITCODE -ne 0) {
    Write-Host "Trying CMD activation..." -ForegroundColor Yellow
    cmd /c "venv\Scripts\activate.bat"
}

# Step 3: Upgrade pip
Write-Host "[3/5] Upgrading pip..." -ForegroundColor Yellow
python -m pip install --upgrade pip

# Step 4: Install requirements
Write-Host "[4/5] Installing packages (this takes 2-3 min)..." -ForegroundColor Yellow
pip install -r requirements.txt
if ($LASTEXITCODE -ne 0) {
    Write-Host "`nSome packages failed. Running fallback install..." -ForegroundColor Yellow
    pip install fastapi uvicorn[standard] python-multipart sqlalchemy aiosqlite
    pip install pydantic pydantic-settings python-dotenv httpx pillow numpy
    pip install opencv-python-headless librosa soundfile scikit-learn imagehash
    pip install transformers twilio slowapi python-jose passlib alembic
    pip install pytest pytest-asyncio anyio
}

# Step 5: Copy .env
Write-Host "[5/5] Setting up .env file..." -ForegroundColor Yellow
if (-not (Test-Path ".env")) {
    Copy-Item ".env.example" ".env"
    Write-Host ".env created from template" -ForegroundColor Green
} else {
    Write-Host ".env already exists, skipping" -ForegroundColor Gray
}

Write-Host "`n========================================" -ForegroundColor Green
Write-Host "  Setup complete! Now run:" -ForegroundColor Green
Write-Host "  python -m uvicorn app.main:app --reload --port 8000" -ForegroundColor White
Write-Host "========================================`n" -ForegroundColor Green
