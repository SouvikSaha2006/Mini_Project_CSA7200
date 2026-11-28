"""
SatyaCheck Backend Runner
Can be executed from any working directory:
    python backend/run.py
or
    python run.py (inside backend/)
"""
import sys
import os
from pathlib import Path

# Add backend directory to sys.path so 'app' is always resolvable
CURRENT_DIR = Path(__file__).resolve().parent
if str(CURRENT_DIR) not in sys.path:
    sys.path.insert(0, str(CURRENT_DIR))

# Ensure working directory is backend directory
os.chdir(CURRENT_DIR)

if __name__ == "__main__":
    import uvicorn
    print("[*] Starting SatyaCheck Backend on http://127.0.0.1:8000 ...")
    uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True)
