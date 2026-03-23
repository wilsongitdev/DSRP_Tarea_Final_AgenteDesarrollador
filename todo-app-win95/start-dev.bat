@echo off
echo 🚀 Iniciando Todo App Windows 95 Style...

echo 📊 Asegurate de que MySQL esté ejecutándose y la base de datos 'todo_app_win95' exista

echo 🐍 Instalando dependencias del backend...
cd backend
pip install -r requirements.txt

echo 🔧 Iniciando servidor backend...
start /B python main.py

echo ⚛️ Instalando dependencias del frontend...
cd ..\frontend
call npm install

echo 🌐 Iniciando servidor frontend...
npm run dev

echo ✅ Aplicación iniciada!
echo 🔗 Frontend: http://localhost:3000
echo 🔗 Backend: http://localhost:8000
echo 📚 API Docs: http://localhost:8000/docs

pause