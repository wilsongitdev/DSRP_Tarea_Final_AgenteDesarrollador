# 🤖 Agente Desarrollador Full-Stack (ReAct)

Este proyecto final consiste en un **Agente Inteligente de Generación de Código Full-Stack** impulsado por LLMs a través de AWS Bedrock. El agente recibe instrucciones en lenguaje natural y es capaz de planificar, escribir, estructurar directorios y generar aplicaciones web completas interactivamente.

## 🚀 Arquitectura del Agente

El sistema utiliza un bucle interactivo **ReAct** (Reason + Act) que le permite investigar su entorno local mediante herramientas (tools) específicas antes de escribir el código o tomar una decisión arquitectónica.

### 🧠 Modelos (AWS Bedrock)
- **Desarrollador Principal (`Claude 4 Sonnet`, modelo `us.anthropic.claude-sonnet-4-20250514-v1:0`)**: Encargado del razonamiento lógico, la planificación y la codificación de la aplicación usando herramientas sobre el *File System* (`agent.py`).
- **Resumidor de Contexto (`Claude 3.5 Haiku`)**: Encargado de comprimir el historial de forma inteligente para evitar agotar la ventana de tokens y superar límites de Throttling (`context.py`).

### 🛠️ Herramientas Entregadas al Agente (`lib/sbx_tools.py`)
El agente dispone de capacidades nativas (Functions/Tools) para interactuar autónomamente con el entorno del usuario:
- `list_directory`: Explorar el árbol de carpetas para comprender la estructura.
- `read_file` / `write_file`: Leer y generar código completo.
- `search_file_content` / `glob`: Búsquedas de código y patrones (regex).
- `replace_in_file`: Reemplazo interactivo para editar código existente sin sobreescribir archivos masivos enteros.

---

## ⚡ Gestión Avanzada de Contexto (`context.py`)

Al generar aplicaciones web (archivos de React, Python, dependencias), el historial de conversación crece rápidamente provocando errores como `ThrottlingException (Too many tokens)`.

Para mitigarlo, desarrollamos un robusto sistema de **Compresión en Tiempo de Ejecución**:
1. Cuando la memoria alcanza los `15,000` tokens, el proceso entra en pausa.
2. Identifica un *punto de corte seguro* (donde no divida la ejecución paralela de una tool).
3. Envía el 75% del historial antiguo a Claude 3.5 Haiku para su condensación.
4. Haiku sustituye miles de líneas de historial y salidas de bash por un solo bloque de resumen preservando errores, directorios generados y metas, permitiendo al Agente Principal continuar de forma continua.

---

## 🎮 Caso de Estudio Práctico (`main.py`)

El archivo `main.py` demuestra el **versionado de contexto por parte del Agente** enfrentando dos retos secuenciales sin perder la memoria de la ejecución anterior:

### 1️⃣ Tarea Principal: Todo App (Windows 95)
> *"Crea una app de lista de tareas estilo Windows 95."*

El agente genera un directorio (`todo-app-win95/`) implementando un backend desde cero de **FastAPI + SQLite** y un frontend moderno con **React + Vite**. Utiliza una estética gris nostálgica de los años 90.

### 2️⃣ Tarea de Modificación: (Windows 10/11)
> *"No me gusta el estilo windows 95, cámbialo y ponle un estilo windows 10/11"*

*(Regla de Sistema)*: **Versionado por Directorios**. El Agente no sobrescribe el trabajo anterior, sino que aplica sus conocimientos de la sesión para clonar e iterar sobre un **NUEVO** directorio de trabajo (ej. `app-tareas-win10/`) introduciendo el diseño moderno (Fluent Design), garantizando el seguimiento y control de versiones de sus propias modificaciones.

---

## 💻 Instalación y Uso Local

Para ejecutar este proyecto en tu propia máquina, sigue estos pasos:

### 1. Clonar y Preparar el Entorno
Se recomienda el uso de un **Entorno Virtual** para mantener las dependencias aisladas.

```powershell
# Crear el entorno virtual (Windows)
python -m venv .venv

# Activar el entorno virtual
# En PowerShell:
.\.venv\Scripts\Activate.ps1
# En CMD:
.\.venv\Scripts\activate.bat

# Instalar dependencias
pip install -r requirements.txt
```

### 2. Configurar Variables de Entorno
Crea un archivo `.env` en la raíz del proyecto basado en `.env.example`:
```text
AWS_ACCESS_KEY_ID=tu_access_key
AWS_SECRET_ACCESS_KEY=tu_secret_key
# No subas este archivo a GitHub (incluido en .gitignore)
```

### 3. Ejecución
Puedes ejecutar el flujo demostrativo del agente:
```bash
python main.py
```
O iniciar directamente una de las aplicaciones generadas siguiendo las instrucciones dentro de sus carpetas correspondientes.


Al compilar, observarás en tu terminal cómo el Agente piensa `[ASISTENTE]`, lanza las herramientas asíncronas `[LLAMADA HERRAMIENTA]` y la notificación emergente de `[COMPRESIÓN ACTIVADA]` regulando automáticamente su memoria a largo plazo.
