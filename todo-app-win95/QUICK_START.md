# 🚀 Quick Start Guide - Todo App Windows 95

## ⚡ Inicio Rápido (2 comandos)

```bash
# 1. Instalar dependencias
cd todo-app-win95
cd backend && pip install -r requirements.txt && cd ../frontend && npm install && cd ..

# 2. Iniciar aplicación
./start-dev.sh  # Linux/Mac
# o
start-dev.bat   # Windows
```

**URLs activas:**
- 🖥️ **Aplicación**: http://localhost:5173
- 🔗 **API**: http://localhost:8000  
- 📖 **Docs**: http://localhost:8000/docs

---

## 🛠 Comandos Específicos de Inicio

### Backend (FastAPI + SQLite)
```bash
cd backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend (React + Vite)
```bash  
cd frontend
npm run dev
```

### Probar API
```bash
python test-api.py
```

---

## 📋 Requisitos Mínimos

- **Python 3.12+** con pip
- **Node.js 18+** con npm
- **Sistema Operativo**: Linux, macOS, Windows

---

## 🎯 Funcionalidades Listas

✅ **Interfaz Windows 95 auténtica** con ventanas, menús y barras de herramientas  
✅ **CRUD completo** de tareas con persistencia SQLite  
✅ **Sistema de prioridades** (Alta/Normal/Baja) con colores  
✅ **Selección múltiple** y acciones por lotes  
✅ **Filtrado dinámico** (Todas/Pendientes/Completadas)  
✅ **Estadísticas en tiempo real** en barra de estado  
✅ **Shortcuts de teclado** (Ctrl+N, F5, etc.)  
✅ **API REST** totalmente funcional con documentación  

---

## 🏗 Arquitectura Técnica

```
Frontend (React)     API (FastAPI)     Database (SQLite)
Port 5173      ←→    Port 8000    ←→    ./database/todos.db
```

### Stack Completo
- **Backend**: FastAPI, SQLAlchemy, SQLite, Uvicorn
- **Frontend**: React 18, Vite, Axios
- **Estilos**: CSS puro estilo Windows 95 auténtico
- **Base de datos**: SQLite con archivo local

---

## 🎨 Elementos UI Implementados

### Ventana Principal
- ✅ Barra de título azul con botones de control
- ✅ Menú completo (File/Edit/View/Help)
- ✅ Barra de herramientas con iconos
- ✅ Lista de tareas con selección múltiple
- ✅ Barra de estado con contadores

### Interacciones
- ✅ Clicks con efectos outset/inset
- ✅ Hover azul auténtico (#316AC5)
- ✅ Checkboxes estilo Windows 95
- ✅ Cuadros de diálogo modales

### Paleta de Colores
- `#c0c0c0` - Gris panel (fondos)
- `#0080ff` - Azul título (barras activas)
- `#808080` - Gris sombra (bordes)
- `#316AC5` - Azul selección (hover)

---

## 📊 API Endpoints

| Método | Endpoint | Función |
|--------|----------|---------|
| GET | `/todos` | Listar todas las tareas |
| POST | `/todos` | Crear nueva tarea |
| GET | `/todos/{id}` | Obtener tarea específica |
| PUT | `/todos/{id}` | Actualizar tarea completa |
| DELETE | `/todos/{id}` | Eliminar tarea |

### Modelo de Datos
```json
{
  "id": 1,
  "title": "Mi tarea",
  "description": "Descripción opcional",
  "completed": false,
  "priority": "normal",
  "due_date": "2024-12-31",
  "created_at": "2024-01-01T10:00:00",
  "updated_at": "2024-01-01T10:00:00"
}
```

---

## 🚨 Solución de Problemas

### Error: "Puerto en uso"
```bash
# Liberar puerto 8000
sudo lsof -t -i:8000 | xargs kill -9

# Liberar puerto 5173  
sudo lsof -t -i:5173 | xargs kill -9
```

### Error: "No module named 'fastapi'"
```bash
cd backend
pip install -r requirements.txt
```

### Error: "npm not found"
```bash
# Instalar Node.js desde https://nodejs.org
# Luego:
cd frontend
npm install
```

### Base de datos no se crea
```bash
# La DB SQLite se crea automáticamente
# Archivo: ./database/todos.db
# Si hay problemas, eliminar y reiniciar backend
```

---

## 📈 Próximos Pasos

Una vez que la aplicación esté funcionando:

1. **Crear tareas** con Ctrl+N o menú File > New Todo
2. **Asignar prioridades** (Alta=Rojo, Normal=Azul, Baja=Verde)
3. **Filtrar vistas** con menú View (All/Pending/Completed)
4. **Selección múltiple** con Shift+Click para acciones por lotes
5. **Ver estadísticas** en tiempo real en la barra de estado

---

## 🎉 ¡Listo!

Tu aplicación Windows 95 está completa y funcional. 

**Disfruta la nostalgia de los 90s mientras organizas tus tareas del 2024!** 🖥️✨

---

*Para más detalles, consulta README.md y SETUP.md*