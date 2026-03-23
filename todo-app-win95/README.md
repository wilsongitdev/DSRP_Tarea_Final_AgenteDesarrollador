# 🪟 Todo Manager - Windows 95 Edition

Una aplicación web de gestión de tareas con la impecable y gloriosa estética retro de Windows 95, diseñada con **98.css**.

## 🚀 Instalación y Uso

Asegúrate de tener instalados **Node.js** y **Python 3.12**.

### 1. Levantar el Backend (API)
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 2. Levantar el Frontend (React)
```bash
cd frontend
npm install
npm run dev
```

Abre **http://localhost:5173** en tu navegador para ver la interfaz de Windows 95.