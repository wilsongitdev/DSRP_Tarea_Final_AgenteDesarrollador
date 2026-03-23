#!/usr/bin/env python3
"""
Script para iniciar el entorno de desarrollo de la aplicación Todo Win95
"""

import subprocess
import sys
import os
import time
import threading

def run_backend():
    """Ejecuta el servidor FastAPI"""
    print("🚀 Iniciando servidor backend (FastAPI)...")
    try:
        os.chdir("backend")
        subprocess.run([sys.executable, "-m", "uvicorn", "main:app", "--reload", "--host", "0.0.0.0", "--port", "8000"])
    except KeyboardInterrupt:
        print("🛑 Servidor backend detenido")

def run_frontend():
    """Ejecuta el servidor de desarrollo de Vite"""
    print("🎨 Iniciando servidor frontend (Vite)...")
    time.sleep(2)  # Esperar un poco para que el backend se inicie primero
    try:
        os.chdir("frontend")
        subprocess.run(["npm", "run", "dev"])
    except KeyboardInterrupt:
        print("🛑 Servidor frontend detenido")

def main():
    print("=" * 60)
    print("🪟 LISTA DE TAREAS WIN95 - ENTORNO DE DESARROLLO")
    print("=" * 60)
    print()
    print("📋 Iniciando aplicación completa...")
    print("   - Backend:  http://localhost:8000")
    print("   - Frontend: http://localhost:5173")
    print("   - API Docs: http://localhost:8000/docs")
    print()
    print("💡 Presiona Ctrl+C para detener ambos servidores")
    print()
    
    # Verificar que estamos en el directorio correcto
    if not os.path.exists("backend") or not os.path.exists("frontend"):
        print("❌ Error: Ejecuta este script desde el directorio raíz del proyecto")
        print("   Directorio actual:", os.getcwd())
        sys.exit(1)
    
    try:
        # Ejecutar ambos servidores en paralelo
        backend_thread = threading.Thread(target=run_backend)
        frontend_thread = threading.Thread(target=run_frontend)
        
        backend_thread.daemon = True
        frontend_thread.daemon = True
        
        backend_thread.start()
        frontend_thread.start()
        
        # Mantener el proceso principal vivo
        backend_thread.join()
        frontend_thread.join()
        
    except KeyboardInterrupt:
        print("\n🛑 Deteniendo servidores...")
        print("✅ Aplicación cerrada correctamente")

if __name__ == "__main__":
    main()