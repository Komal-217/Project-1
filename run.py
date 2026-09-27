#!/usr/bin/env python3
"""
Entry point. Run:  python run.py

  --reset   delete campus.db and re-seed from backend/seed_data.py
  --port N  serve on a different port (default 8000)

Nothing to install. Python 3.10+ standard library only.
"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from backend.database import init_db, DB_PATH
from backend.api import serve

def main() -> None:
    reset = "--reset" in sys.argv
    port = 8000
    if "--port" in sys.argv:
        port = int(sys.argv[sys.argv.index("--port") + 1])

    init_db(force=reset)
    print(f"Database ready at {DB_PATH}")
    serve(port=port)

if __name__ == "__main__":
    main()
