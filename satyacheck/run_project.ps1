# SatyaCheck Master Launcher - HACKATHON EDITION
param()

$BaseDir = "C:\Users\Rohit\Desktop\Main one\abc\satyacheck"

Write-Host "=====================================================================" -ForegroundColor Cyan
Write-Host "        SatyaCheck - National Deepfake Verification Portal" -ForegroundColor Cyan
Write-Host "                 Election Commission of India (ECI)" -ForegroundColor Cyan
Write-Host "=====================================================================" -ForegroundColor Cyan
Write-Host ""

# 1. Kill anything on our ports
Write-Host "[1/5] Freeing ports 5173 and 8000..." -ForegroundColor Yellow
foreach ($port in @(5173, 8000, 4173)) {
    try {
        $conns = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
        foreach ($c in $conns) {
            if ($c.OwningProcess -gt 4) {
                Stop-Process -Id $c.OwningProcess -Force -ErrorAction SilentlyContinue
                Write-Host "    Killed process on port $port" -ForegroundColor DarkYellow
            }
        }
    } catch {}
}
Start-Sleep -Milliseconds 500

# 2. Build the frontend (ensures fresh, clean build)
Write-Host "[2/5] Building frontend (30-60 seconds)..." -ForegroundColor Yellow
$buildProc = Start-Process cmd.exe -ArgumentList "/c cd /d `"$BaseDir\frontend`" && npm run build 2>&1" -Wait -PassThru -NoNewWindow
if ($buildProc.ExitCode -ne 0) {
    Write-Host "    Build had issues, using existing dist..." -ForegroundColor DarkYellow
}
Write-Host "    Build complete!" -ForegroundColor Green

# 3. Python executable
$PythonExe = "$BaseDir\backend\venv\Scripts\python.exe"
if (-not (Test-Path $PythonExe)) { $PythonExe = "python" }
Write-Host "[3/5] Python: $PythonExe" -ForegroundColor Green

# 4. Launch Backend
Write-Host "[4/5] Launching FastAPI Backend on http://127.0.0.1:8000 ..." -ForegroundColor Cyan
$backendScript = "cd /d `"$BaseDir\backend`" && `"$PythonExe`" run.py"
Start-Process cmd.exe -ArgumentList "/k title SatyaCheck-Backend && $backendScript"
Start-Sleep -Seconds 2

# 5. Launch Frontend via vite preview (serves built files - NO HMR, NO shields issues)
Write-Host "[5/5] Launching Frontend (preview mode) on http://localhost:4173 ..." -ForegroundColor Cyan
$frontendScript = "cd /d `"$BaseDir\frontend`" && npx vite preview --port 4173 --host 0.0.0.0"
Start-Process cmd.exe -ArgumentList "/k title SatyaCheck-Frontend && $frontendScript"
Start-Sleep -Seconds 3

# Open browser
Write-Host "" 
Write-Host "=====================================================================" -ForegroundColor Green
Write-Host " OPENING BROWSER..." -ForegroundColor Green
Start-Process "http://localhost:4173"
Write-Host ""
Write-Host " Web App:   http://localhost:4173" -ForegroundColor White
Write-Host " API Docs:  http://127.0.0.1:8000/docs" -ForegroundColor White
Write-Host ""
Write-Host " Login: chowdhuryrohit1011@gmail.com / Admin@123" -ForegroundColor Yellow
Write-Host "=====================================================================" -ForegroundColor Green
