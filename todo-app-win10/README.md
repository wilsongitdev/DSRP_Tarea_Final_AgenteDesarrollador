# Todo App Windows 10 Style

Una aplicación moderna de lista de tareas con diseño Windows 10/11, tipografía grande y clara, y experiencia de usuario mejorada.

## 🎨 Características Modernas

- ✅ **Interfaz Windows 10/11**: Diseño Fluent Design System auténtico
- 📝 **Tipografía grande**: Texto de 16-20px, fácil de leer con Segoe UI
- 🎯 **Sistema de prioridades visual**: Iconos y colores distintivos
- 📊 **Animaciones fluidas**: Transiciones suaves y micro-interacciones
- 🔍 **Búsqueda en tiempo real**: Filtrado instantáneo de tareas
- 📱 **Totalmente responsive**: Se adapta a cualquier dispositivo
- 🎭 **Efectos visuales**: Hover, focus y estados de carga modernos
- ⚡ **Rendimiento optimizado**: Carga rápida y navegación fluida

## 🆚 Mejoras vs Versión Windows 95

### Tipografía y Legibilidad
- **Antes**: 11px MS Sans Serif, difícil de leer
- **Ahora**: 16-20px Segoe UI, clara y moderna

### Diseño Visual
- **Antes**: Bordes 3D, colores planos
- **Ahora**: Sombras suaves, gradientes, efectos de vidrio

### Experiencia de Usuario
- **Antes**: Interfaz básica estática
- **Ahora**: Animaciones, estados hover, feedback visual

### Funcionalidades
- **Antes**: CRUD básico
- **Ahora**: Búsqueda, filtros, validación mejorada

## 🚀 Tecnologías

- **Backend**: FastAPI + Python 3.12
- **Frontend**: React 18 + Vite
- **Estilos**: Tailwind CSS + CSS Variables
- **Base de Datos**: MySQL 8.0
- **Iconos**: Heroicons + SVG personalizados

## 📱 Interfaz Moderna

### 🎨 Paleta de Colores Windows 10
```css
Primary Blue: #0078d4
Surface White: #ffffff  
Background: #f3f3f3
Text Dark: #323130
Text Secondary: #605e5c
Success Green: #107c10
Warning Orange: #ff8c00
Error Red: #d13438
```

### 📐 Tipografía Escalada
- **Títulos principales**: 20px Segoe UI Semibold
- **Contenido de tareas**: 18px Segoe UI Regular  
- **Descripciones**: 16px Segoe UI Regular
- **Metadatos**: 14px Segoe UI Regular
- **Botones**: 16px Segoe UI Medium

### 🎯 Sistema de Prioridades Visual
- **Alta** 🔴: Estrella roja, borde rojo, fondo rosado
- **Normal** 🟡: Línea naranja, borde naranja, fondo amarillento
- **Baja** 🟢: Flecha verde, borde verde, fondo verdoso

## 🔧 Instalación y Uso

### Opción 1: Desarrollo Rápido
```bash
# Clonar proyecto
git clone <repository-url>
cd todo-app-win10

# Configurar MySQL
mysql -u root -p -e "CREATE DATABASE todo_app_win10;"

# Ejecutar scripts automáticos
./start-dev.sh  # Linux/Mac
# o
start-dev.bat   # Windows
```

### Opción 2: Docker
```bash
docker-compose up -d
```

### Opción 3: Manual
```bash
# Backend
cd backend
pip install -r requirements.txt
python main.py

# Frontend (nueva terminal)
cd frontend
npm install
npm run dev
```

## 📊 Funcionalidades Avanzadas

### 🔍 Búsqueda Inteligente
- Búsqueda en tiempo real por título y descripción
- Sin delay, filtrado instantáneo
- Resaltado visual de resultados

### 🎛️ Filtros Dinámicos
- **Todas**: Mostrar todas las tareas
- **Pendientes**: Solo tareas sin completar
- **Completadas**: Solo tareas finalizadas

### ⚡ Estados Interactivos
- **Hover effects**: Elevación suave de cards
- **Loading states**: Spinners en acciones
- **Focus states**: Bordes azules en inputs
- **Disabled states**: Opacidad reducida

### 📈 Barra de Progreso
- Porcentaje visual de completado
- Gradiente de colores dinámico
- Animaciones de progreso suaves

## 🎮 Atajos de Teclado

- **Ctrl + N**: Nueva tarea
- **F5**: Actualizar lista
- **Escape**: Cerrar modales
- **Enter**: Confirmar formularios

## 📱 Responsive Design

- **Desktop** (1200px+): Layout completo con sidebar
- **Tablet** (768px-1199px): Layout optimizado
- **Mobile** (320px-767px): Stack vertical, menús colapsables

## 🔗 URLs de Acceso

- **Aplicación**: http://localhost:3000
- **API Backend**: http://localhost:8000  
- **Documentación**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/health

## 📁 Estructura del Proyecto

```
todo-app-win10/
├── backend/              # API FastAPI
│   ├── models/          # SQLAlchemy models
│   ├── routers/         # API endpoints
│   └── main.py          # Server principal
├── frontend/            # React App
│   ├── src/
│   │   ├── components/  # Componentes React
│   │   ├── services/    # API client
│   │   └── App.jsx      # Componente raíz
│   └── index.html       # HTML + CSS moderno
├── docker-compose.yml   # Orquestación
├── start-dev.sh        # Script Linux/Mac
└── start-dev.bat       # Script Windows
```

## 🎯 Características Destacadas

### 💫 Animaciones CSS Modernas
- Fade-in escalonado de elementos
- Hover elevations con transform
- Loading spinners personalizados
- Transiciones suaves (0.2s ease)

### 🎨 Fluent Design System
- Acrylic backgrounds (efecto vidrio)
- Depth shadows (sombras en capas)
- Reveal highlight (iluminación hover)
- Connected animations

### ⚡ Optimizaciones UX
- Auto-focus en formularios
- Confirmaciones intuitivas
- Estados de carga visibles
- Error handling elegante

¡Disfruta de una experiencia moderna y elegante para gestionar tus tareas! ✨