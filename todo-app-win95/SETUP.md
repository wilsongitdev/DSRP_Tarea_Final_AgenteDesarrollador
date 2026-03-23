# Guía de Configuración - Todo App Windows 95

## 📋 Prerrequisitos

### Software Requerido
- Python 3.12+ ([Descargar](https://www.python.org/downloads/))
- Node.js 18+ y npm ([Descargar](https://nodejs.org/))
- MySQL 8.0+ ([Descargar](https://dev.mysql.com/downloads/installer/))
- Git ([Descargar](https://git-scm.com/downloads))

## 🗄️ Configuración de MySQL

### 1. Instalar MySQL
- Descargar e instalar MySQL Server 8.0
- Durante la instalación, establecer una contraseña para el usuario `root`
- Asegurarse de que el servicio MySQL esté ejecutándose

### 2. Crear la Base de Datos
Opción A - Línea de comandos:
```sql
mysql -u root -p
CREATE DATABASE todo_app_win95;
EXIT;
```

Opción B - MySQL Workbench:
- Abrir MySQL Workbench
- Conectar al servidor local
- Ejecutar: `CREATE DATABASE todo_app_win95;`

### 3. Configurar Usuario (Opcional)
Para mayor seguridad, crear un usuario específico:
```sql
CREATE USER 'todouser'@'localhost' IDENTIFIED BY 'todopass';
GRANT ALL PRIVILEGES ON todo_app_win95.* TO 'todouser'@'localhost';
FLUSH PRIVILEGES;
```

## ⚙️ Configuración del Backend

### 1. Variables de Entorno
Copiar y editar el archivo de configuración:
```bash
cd backend
cp .env.example .env
```

Editar `backend/.env`:
```env
MYSQL_USER=root          # o 'todouser' si creaste uno específico
MYSQL_PASSWORD=tu_password_aqui
MYSQL_HOST=localhost
MYSQL_DATABASE=todo_app_win95
```

### 2. Instalar Dependencias Python
```bash
cd backend
pip install -r requirements.txt
```

### 3. Verificar Conexión
```bash
python -c "from models.database import engine; print('✅ Conexión exitosa!' if engine.connect() else '❌ Error de conexión')"
```

## 🌐 Configuración del Frontend

### 1. Instalar Dependencias
```bash
cd frontend
npm install
```

### 2. Verificar Configuración
El frontend está configurado para conectarse a `http://localhost:8000`

## 🚀 Ejecutar la Aplicación

### Método 1: Automático
```bash
# Linux/Mac
chmod +x start-dev.sh
./start-dev.sh

# Windows
start-dev.bat
```

### Método 2: Manual

**Terminal 1 - Backend:**
```bash
cd backend
python main.py
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## 🔍 Verificar Instalación

1. **Backend API**: http://localhost:8000
   - Deberías ver: `{"message": "Todo App Windows 95 Style API"}`

2. **API Docs**: http://localhost:8000/docs
   - Documentación interactiva de la API

3. **Frontend**: http://localhost:3000
   - Interfaz Windows 95 de la aplicación

## ❗ Solución de Problemas

### Error de Conexión MySQL
```
sqlalchemy.exc.OperationalError: (mysql.connector.errors.ProgrammingError) 1045 (28000): Access denied
```
**Solución**: Verificar credenciales en `.env`

### Puerto en Uso
```
OSError: [Errno 48] Address already in use
```
**Solución**: 
- Backend: Cambiar puerto en `main.py`
- Frontend: Usar `npm run dev -- --port 3001`

### Módulo No Encontrado
```
ModuleNotFoundError: No module named 'fastapi'
```
**Solución**: `pip install -r requirements.txt`

### Error CORS
```
CORS policy: No 'Access-Control-Allow-Origin' header
```
**Solución**: Verificar que el backend esté corriendo en puerto 8000

## 📊 Verificar Base de Datos

Después de la primera ejecución, verificar que las tablas se crearon:
```sql
USE todo_app_win95;
SHOW TABLES;
DESCRIBE todos;
```

Deberías ver la tabla `todos` con las siguientes columnas:
- id (int, primary key)
- title (varchar)
- description (varchar)
- completed (boolean)
- priority (varchar)
- created_at (datetime)
- updated_at (datetime)

## 🎯 URLs Importantes

- **Aplicación**: http://localhost:3000
- **API Backend**: http://localhost:8000
- **Documentación API**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/health

¡Listo! Ahora puedes disfrutar de tu aplicación de tareas estilo Windows 95 🎉