#!/bin/bash

echo "🚀 Iniciando Todo App Windows 10 Style..."

# Crear base de datos si no existe
echo "📊 Configurando base de datos MySQL..."
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS todo_app_win10;"

# Instalar dependencias del backend
echo "🐍 Instalando dependencias del backend..."
cd backend
pip install -r requirements.txt

# Iniciar backend en segundo plano
echo "🔧 Iniciando servidor backend..."
python main.py &
BACKEND_PID=$!

# Esperar un momento para que el backend inicie
sleep 3

# Instalar dependencias del frontend
echo "⚛️ Instalando dependencias del frontend..."
cd ../frontend
npm install

# Iniciar frontend
echo "🌐 Iniciando servidor frontend..."
npm run dev &
FRONTEND_PID=$!

echo "✅ Aplicación iniciada!"
echo "🔗 Frontend: http://localhost:3000"
echo "🔗 Backend: http://localhost:8000"
echo "📚 API Docs: http://localhost:8000/docs"

# Función para limpiar procesos al salir
cleanup() {
    echo "🔄 Cerrando servidores..."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    exit 0
}

# Capturar señales para limpiar
trap cleanup SIGINT SIGTERM

# Esperar indefinidamente
wait