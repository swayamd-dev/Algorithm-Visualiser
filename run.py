import subprocess
import os
import time
import webbrowser

# Get the directory where this script is located
BASE_DIR = r"C:\Users\sdabr\Algorithm-Visualiser"

def run_backend():
    backend_path = os.path.join(BASE_DIR, "backend")
    return subprocess.Popen(
        f'cd /d "{backend_path}" && venv\\Scripts\\activate && uvicorn main:app --reload --port 8000',
        shell=True
    )

def run_frontend():
    frontend_path = os.path.join(BASE_DIR, "frontend")
    return subprocess.Popen(
        f'cd /d "{frontend_path}" && npm run dev',
        shell=True
    )

if __name__ == "__main__":
    print("=" * 50)
    print("   DSA Algorithm Visualizer")
    print("=" * 50)
    
    print("\nStarting Backend...")
    backend_process = run_backend()
    
    time.sleep(3)
    
    print("Starting Frontend...")
    frontend_process = run_frontend()
    
    time.sleep(2)
    webbrowser.open("http://localhost:5173")
    
    print("\nServers are running!")
    print("Backend:  http://localhost:8000")
    print("rontend: http://localhost:5173")
    print("\n⚠️  Close this window to stop the servers")
    
    try:
        backend_process.wait()
    except KeyboardInterrupt:
        print("\nShutting down...")
        backend_process.terminate()
        frontend_process.terminate()