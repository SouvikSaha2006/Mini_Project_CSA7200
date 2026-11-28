@echo off
setlocal enabledelayedexpansion
title SatyaCheck Launcher

set "BASE=C:\Users\Rohit\Desktop\Main one\abc\satyacheck"
set "PYTHON=%BASE%\backend\venv\Scripts\python.exe"

echo.
echo =====================================================================
echo  SatyaCheck - National Deepfake Portal - ECI
echo =====================================================================
echo.

echo [1] Stopping any old servers on ports 4173 and 8000...
for /f "tokens=5" %%P in ('netstat -ano 2^>nul ^| findstr ":4173 :8000 :5173"') do (
    if not "%%P"=="0" taskkill /F /PID %%P >nul 2>&1
)

echo [2] Starting Backend (http://127.0.0.1:8000)...
start "Backend-8000" cmd /k "cd /d "%BASE%\backend" && "%PYTHON%" run.py"

echo [3] Waiting 2 seconds for backend...
timeout /t 2 /nobreak >nul

echo [4] Starting Frontend Preview (http://localhost:4173)...
start "Frontend-4173" cmd /k "cd /d "%BASE%\frontend" && npx vite preview --port 4173 --host 0.0.0.0"

echo [5] Waiting 3 seconds then opening browser...
timeout /t 3 /nobreak >nul

start "" "http://localhost:4173"

echo.
echo =====================================================================
echo  RUNNING!
echo  Open:  http://localhost:4173
echo  Login: chowdhuryrohit1011@gmail.com
echo  Pass:  Admin@123
echo =====================================================================
echo.
pause
