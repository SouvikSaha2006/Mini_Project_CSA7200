@echo off
echo ========================================
echo   SatyaCheck Backend - Windows Setup
echo ========================================

echo [1/4] Creating virtual environment...
python -m venv venv

echo [2/4] Activating venv...
call venv\Scripts\activate.bat

echo [3/4] Upgrading pip...
python -m pip install --upgrade pip

echo [4/4] Installing packages...
pip install fastapi "uvicorn[standard]" python-multipart sqlalchemy aiosqlite
pip install pydantic pydantic-settings python-dotenv httpx pillow numpy
pip install opencv-python-headless librosa soundfile scikit-learn imagehash
pip install transformers twilio slowapi "python-jose[cryptography]" "passlib[bcrypt]"
pip install alembic pytest pytest-asyncio anyio

if not exist .env (
    copy .env.example .env
    echo .env created!
)

echo.
echo ========================================
echo   Done! Now run:
echo   python -m uvicorn app.main:app --reload --port 8000
echo ========================================
pause
