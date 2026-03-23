-- Crear base de datos si no existe
CREATE DATABASE IF NOT EXISTS todo_app_win95;

-- Usar la base de datos
USE todo_app_win95;

-- Las tablas se crearán automáticamente por SQLAlchemy
-- Este archivo es solo para referencia y configuración inicial

-- Opcional: Insertar algunos datos de ejemplo
-- NOTA: SQLAlchemy creará las tablas automáticamente
-- Los datos de ejemplo se pueden insertar después

-- Verificar que la base de datos fue creada
SELECT 'Database todo_app_win95 created successfully!' as status;