# SatyaCheck — Complete VS Code Setup Guide
# ============================================
# Follow these steps IN ORDER. Everything runs locally.
# Estimated time: 15–20 minutes

# ─────────────────────────────────────────────
# STEP 1 — PREREQUISITES (install once)
# ─────────────────────────────────────────────

# Install Python 3.11+
# Windows: https://www.python.org/downloads/
# Mac:     brew install python@3.11
# Check:
python --version    # should be 3.11.x or 3.12.x

# Install Node.js 18+
# https://nodejs.org/en/download
# Check:
node --version      # should be 18.x or 20.x
npm --version

# Install Git
# https://git-scm.com/downloads

# ─────────────────────────────────────────────
# STEP 2 — OPEN IN VS CODE
# ─────────────────────────────────────────────

# Open the satyacheck folder in VS Code
# File → Open Folder → select satyacheck/

# Install these VS Code extensions (recommended):
# - Python (Microsoft)
# - Pylance
# - ESLint
# - Prettier
# - Tailwind CSS IntelliSense
# - Thunder Client (for API testing)

# ─────────────────────────────────────────────
# STEP 3 — BACKEND SETUP
# ─────────────────────────────────────────────

# Open a NEW terminal in VS Code (Ctrl+` or Terminal → New Terminal)
# Then run these commands:

cd backend

# Create virtual environment
python -m venv venv

# Activate it:
# Windows PowerShell:
venv\Scripts\Activate.ps1
# Windows CMD:
venv\Scripts\activate.bat
# Mac / Linux:
source venv/bin/activate

# You should see (venv) in your terminal prompt

# Install dependencies (takes 2-5 min first time)
pip install -r requirements.txt

# Copy environment file
cp .env.example .env
# Open .env and check the values (defaults work for development)

# Start the backend server
uvicorn app.main:app --reload --port 8000

# ✅ You should see:
#   INFO: Uvicorn running on http://127.0.0.1:8000
#   ✅ Database initialized
#   ✅ SatyaCheck API started — development mode

# Test it: open http://localhost:8000/docs in your browser
# You should see the Swagger API documentation

# ─────────────────────────────────────────────
# STEP 4 — FRONTEND SETUP
# ─────────────────────────────────────────────

# Open a SECOND terminal in VS Code (click the + icon in terminal panel)

cd frontend

# Install dependencies
npm install

# Start the frontend dev server
npm run dev

# ✅ You should see:
#   VITE v5.x.x  ready in xxx ms
#   ➜  Local:   http://localhost:5173/

# Open http://localhost:5173 in your browser
# You should see the full SatyaCheck dashboard!

# ─────────────────────────────────────────────
# STEP 5 — WHATSAPP BOT SETUP (optional)
# ─────────────────────────────────────────────

# Open a THIRD terminal

cd whatsapp-bot
npm install
cp .env.example .env

# For the bot to work you need:
# A) Twilio account — sign up free at https://www.twilio.com
#    Get your Account SID and Auth Token from the Twilio Console
#    Fill them into whatsapp-bot/.env

# B) ngrok — to expose localhost to internet
#    Download: https://ngrok.com/download
#    Run in a 4th terminal: ngrok http 3001
#    Copy the HTTPS URL (e.g. https://abc123.ngrok.io)

# C) In Twilio Console:
#    Messaging → Try it out → Send a WhatsApp message
#    Sandbox Settings → "When a message comes in":
#    https://abc123.ngrok.io/webhook  (POST)

# Start the bot
node index.js

# ─────────────────────────────────────────────
# STEP 6 — RUN TESTS
# ─────────────────────────────────────────────

# In the backend terminal (with venv active):
cd backend
pytest tests/ -v

# ─────────────────────────────────────────────
# STEP 7 — ALL RUNNING? CHECK THESE URLS
# ─────────────────────────────────────────────

# Frontend:        http://localhost:5173
# Backend API:     http://localhost:8000
# API Docs:        http://localhost:8000/docs
# API ReDoc:       http://localhost:8000/redoc
# Health check:    http://localhost:8000/health

# ─────────────────────────────────────────────
# TROUBLESHOOTING
# ─────────────────────────────────────────────

# Problem: "ModuleNotFoundError" in backend
# Fix: Make sure venv is activated (you see "(venv)" in terminal)
#      Then: pip install -r requirements.txt

# Problem: "npm: command not found"
# Fix: Install Node.js from nodejs.org and restart terminal

# Problem: Frontend shows no data
# Fix: Make sure backend is running on port 8000
#      The frontend falls back to demo data if backend is offline —
#      so it still works! Connect backend for real API data.

# Problem: Port 8000 already in use
# Fix: uvicorn app.main:app --reload --port 8001
#      Then update frontend/vite.config.js proxy target to :8001

# Problem: Python version mismatch
# Fix: Use python3 instead of python, pip3 instead of pip

# Problem: Windows PowerShell script execution policy
# Fix: Run as Administrator:
#      Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# ─────────────────────────────────────────────
# HACKATHON DEMO TIPS
# ─────────────────────────────────────────────

# 1. The app works WITHOUT backend too (uses demo data)
#    Just run: cd frontend && npm run dev

# 2. To demo file upload:
#    - Upload any MP4/MP3/JPG — backend will analyze and return result
#    - Use the "From URL" tab to paste any YouTube URL

# 3. To demo WhatsApp:
#    - Use the built-in simulator on /whatsapp page
#    - Or set up real Twilio integration (Step 5)

# 4. For live demo build:
#    cd frontend && npm run build
#    The built files are in frontend/dist/

# 5. Key talking points for judges:
#    - 500M WhatsApp users can use this with NO app download
#    - 15 Indian languages supported (unique in the world)
#    - 60-second verification vs hours for manual fact-checking
#    - Perceptual hashing catches re-compressed copies
#    - Auto-generates court-admissible MCC violation packages

# ─────────────────────────────────────────────
# FILE STRUCTURE REFERENCE
# ─────────────────────────────────────────────

# satyacheck/
# ├── backend/
# │   ├── app/
# │   │   ├── main.py              ← FastAPI app entry point
# │   │   ├── core/
# │   │   │   ├── config.py        ← App settings (reads .env)
# │   │   │   └── database.py      ← SQLAlchemy async DB setup
# │   │   ├── api/
# │   │   │   ├── detect.py        ← POST /api/detect/upload
# │   │   │   ├── dashboard.py     ← GET /api/dashboard/*
# │   │   │   ├── whatsapp.py      ← POST /api/whatsapp/webhook
# │   │   │   ├── registry.py      ← GET /api/registry/candidates
# │   │   │   └── viral.py         ← GET /api/viral/fingerprints
# │   │   ├── models/
# │   │   │   ├── verification.py  ← Verification DB model
# │   │   │   ├── candidate.py     ← Candidate DB model
# │   │   │   └── incident.py      ← Incident DB model
# │   │   └── services/
# │   │       └── detection.py     ← AI detection pipeline ⭐
# │   ├── tests/
# │   │   └── test_api.py          ← pytest test suite
# │   ├── requirements.txt
# │   └── .env.example
# │
# ├── frontend/
# │   ├── src/
# │   │   ├── App.jsx              ← Router + nav layout
# │   │   ├── main.jsx             ← React entry point
# │   │   ├── pages/
# │   │   │   ├── VerifyPage.jsx   ← Upload + detection UI ⭐
# │   │   │   ├── DashboardPage.jsx← ECI command center
# │   │   │   ├── WhatsAppPage.jsx ← Bot simulator
# │   │   │   ├── ViralPage.jsx    ← Spread tracker
# │   │   │   └── RegistryPage.jsx ← Candidate biometrics
# │   │   ├── components/
# │   │   │   ├── StatCard.jsx
# │   │   │   ├── VerdictBadge.jsx
# │   │   │   ├── ScoreBar.jsx
# │   │   │   └── SeverityBadge.jsx
# │   │   ├── hooks/
# │   │   │   └── useApi.js        ← Data fetching hooks
# │   │   ├── utils/
# │   │   │   └── api.js           ← Axios API client
# │   │   └── styles/
# │   │       └── index.css        ← Tailwind + custom styles
# │   ├── index.html
# │   ├── vite.config.js
# │   └── tailwind.config.js
# │
# └── whatsapp-bot/
#     ├── index.js                 ← Twilio webhook handler ⭐
#     └── .env.example
