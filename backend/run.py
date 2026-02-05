#!/usr/bin/env python
"""
Run script for the FastAPI server
"""

import subprocess
import sys

if __name__ == "__main__":
    print("🚀 Starting Automated Project Report Generator API Server...")
    print("📍 Server will be available at: http://localhost:8000")
    print("📚 Interactive API docs: http://localhost:8000/docs")
    print("Press Ctrl+C to stop the server\n")
    
    try:
        subprocess.run([
            sys.executable, "-m", "uvicorn",
            "main:app",
            "--host", "0.0.0.0",
            "--port", "8000",
            "--reload"
        ])
    except KeyboardInterrupt:
        print("\n\n✋ Server stopped by user")
        sys.exit(0)
    except Exception as e:
        print(f"\n❌ Error: {e}")
        sys.exit(1)
