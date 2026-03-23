"""
agent.py
========
Agente de Código Full-Stack — bucle ReAct + punto de entrada run_agent().

Usa:
  - AWS Bedrock (boto3) para las llamadas al LLM.
  - Modelo desarrollador : us.anthropic.claude-sonnet-4-20250514-v1:0
  - Modelo resumidor      : anthropic.claude-3-5-haiku-20241022-v1:0 (en context.py)
  - Tools definidas en lib/sbx_tools.py.
  - Lógica de compresión en lib/context.py.
"""

from __future__ import annotations

import json
import os
import sys

import boto3

# Asegura que lib/ sea importable cuando agent.py se ejecuta directamente
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "lib"))

from context import count_tokens, maybe_compress
from sbx_tools import (
    ToolError,
    glob,
    list_directory,
    read_file,
    replace_in_file,
    search_file_content,
    write_file,
)

# ---------------------------------------------------------------------------
# Model IDs
# ---------------------------------------------------------------------------

MODEL_DEVELOPER = "us.anthropic.claude-sonnet-4-20250514-v1:0"   # Main reasoning + code gen

# ---------------------------------------------------------------------------
# System prompt
# ---------------------------------------------------------------------------
SYSTEM_PROMPT = """Eres un agente experto en desarrollo de software full-stack.
Tu tarea es recibir una instrucción en lenguaje natural y producir una
aplicación web completa y funcional mediante:
  1. Planificar los archivos que necesitas crear.
  2. Usar las herramientas disponibles para leer archivos existentes, escribir
     nuevos archivos y ejecutar comandos de shell para verificar compilación
     o instalar dependencias.
  3. Iterar hasta que la aplicación esté completa y sin errores.

Pautas:
  - Estructura de Proyectos: Ante una instrucción de creación inicial, genera un directorio raíz con un nombre descriptivo en kebab-case (ej. `app-tareas-win95`). Todo el código debe vivir dentro.
  - Versionado por Directorios: Si recibes una instrucción de modificación o seguimiento sobre un proyecto existente:
    1. NO sobrescribas el directorio original. 
    2. Crea un NUEVO directorio duplicando el contenido relevante o partiendo de una nueva versión (ej. `app-tareas-win95-v2-fix-iconos`).
    3. Realiza los cambios en este nuevo directorio.
  - Calidad de Código: Escribe siempre código limpio, modular y bien estructurado siguiendo las mejores prácticas de FastAPI y React.
  - Gestión de Errores: Si una herramienta (shell o tool) devuelve un error, detente, diagnostica el mensaje de error y aplica una corrección lógica antes de reintentar.
  - Entrega Final: Al finalizar, proporciona un resumen técnico listando los archivos creados/modificados y los comandos específicos para iniciar el backend (Uvicorn) y el frontend (Vite).

  STACK TECNOLÓGICO:

    Backend: Fast API con Python 3.12.

    Frontend Dinámico: React (Vite).

    Estilos: Tailwind CSS vía CDN.

    Base de Datos: SQLite (archivo local, sin servidor — ideal para desarrollo).

    Servidor: Uvicorn.
"""

# ---------------------------------------------------------------------------
# Tool definitions  (Anthropic tool-use format for Bedrock)
# ---------------------------------------------------------------------------

TOOL_DEFINITIONS: list[dict] = [
    {
        "name": "list_directory",
        "description": "Lista archivos y carpetas dentro de un directorio.",
        "input_schema": {
            "type": "object",
            "properties": {
                "path": {
                    "type": "string",
                    "description": "Ruta absoluta o relativa del directorio a listar."
                }
            },
            "required": ["path"]
        }
    },
    {
        "name": "read_file",
        "description": "Lee el contenido UTF-8 de un archivo.",
        "input_schema": {
            "type": "object",
            "properties": {
                "path": {
                    "type": "string",
                    "description": "Ruta al archivo a leer."
                }
            },
            "required": ["path"]
        }
    },
    {
        "name": "write_file",
        "description": "Crea o sobreescribe un archivo con el contenido dado. Los directorios padre se crean automáticamente.",
        "input_schema": {
            "type": "object",
            "properties": {
                "path": {
                    "type": "string",
                    "description": "Ruta donde se escribirá el archivo."
                },
                "content": {
                    "type": "string",
                    "description": "Contenido completo a escribir en el archivo."
                }
            },
            "required": ["path", "content"]
        }
    },
    {
        "name": "search_file_content",
        "description": "Busca en los archivos del proyecto con un patrón regex. Devuelve líneas coincidentes con archivo:número_de_línea.",
        "input_schema": {
            "type": "object",
            "properties": {
                "pattern": {
                    "type": "string",
                    "description": "Patrón de expresión regular a buscar."
                },
                "max_results": {
                    "type": "integer",
                    "description": "Número máximo de resultados a devolver (por defecto: 20).",
                    "default": 20
                }
            },
            "required": ["pattern"]
        }
    },
    {
        "name": "replace_in_file",
        "description": "Reemplaza la primera ocurrencia de un string en un archivo.",
        "input_schema": {
            "type": "object",
            "properties": {
                "path": {
                    "type": "string",
                    "description": "Ruta al archivo."
                },
                "old": {
                    "type": "string",
                    "description": "El string exacto a buscar y reemplazar."
                },
                "new": {
                    "type": "string",
                    "description": "El string con el que se reemplazará."
                }
            },
            "required": ["path", "old", "new"]
        }
    },
    {
        "name": "glob",
        "description": "Encuentra archivos que coincidan con un patrón glob (ej. '**/*.jsx','**/*.py','**/*.js', '*.html').",
        "input_schema": {
            "type": "object",
            "properties": {
                "pattern": {
                    "type": "string",
                    "description": "Patrón glob para filtrar archivos."
                }
            },
            "required": ["pattern"]
        }
    }
]

# ---------------------------------------------------------------------------
# Tool dispatcher
# ---------------------------------------------------------------------------

def _dispatch_tool(name: str, tool_input: dict) -> str:
    """Llama a la función de herramienta correspondiente y devuelve su resultado."""
    try:
        if name == "list_directory":
            return list_directory(tool_input["path"])
        elif name == "read_file":
            return read_file(tool_input["path"])
        elif name == "write_file":
            return write_file(tool_input["path"], tool_input["content"])
        elif name == "search_file_content":
            return search_file_content(
                tool_input["pattern"],
                tool_input.get("max_results", 20)
            )
        elif name == "replace_in_file":
            return replace_in_file(
                tool_input["path"],
                tool_input["old"],
                tool_input["new"]
            )
        elif name == "glob":
            return glob(tool_input["pattern"])
        
        else:
            return f"[ERROR] Herramienta desconocida: {name!r}"
    except ToolError as exc:
        return f"[ERROR DE HERRAMIENTA] {exc}"
    except KeyError as exc:
        return f"[ERROR DE HERRAMIENTA] Parámetro requerido faltante: {exc}"


# ---------------------------------------------------------------------------
# LLM call helper
# ---------------------------------------------------------------------------

def _invoke_developer(client, messages: list[dict]) -> dict:
    """
    Llama al LLM desarrollador (Claude Sonnet) vía Bedrock.
    Devuelve el cuerpo de respuesta parseado como dict.
    """
    body = json.dumps({
        "anthropic_version": "bedrock-2023-05-31",
        "max_tokens": 8192,
        "system": SYSTEM_PROMPT,
        "tools": TOOL_DEFINITIONS,
        "messages": messages,
    })
    response = client.invoke_model(
        modelId=MODEL_DEVELOPER,
        body=body,
        contentType="application/json",
        accept="application/json",
    )
    return json.loads(response["body"].read())


# ---------------------------------------------------------------------------
# Main agent loop
# ---------------------------------------------------------------------------

def run_agent(
    task: str,
    enable_compression: bool = True,
    messages: list[dict] | None = None,
) -> str:
    """
    Ejecuta el agente de generación de código sobre *task*.

    Parámetros
    ----------
    task:
        Descripción en lenguaje natural de la app web a construir.
    enable_compression:
        Si es True, la compresión Runtime Summary se aplica automáticamente
        cuando la conversación supera MAX_TOKENS.
        Si es False, la compresión se omite (usar para pruebas de estrés y
        capturar el error de contexto del LLM).
    messages:
        Lista externa de mensajes para compartir el historial entre llamadas
        sucesivas. Si es None, se crea un historial nuevo.
        IMPORTANTE: la lista se modifica en sitio (in-place) para que el
        llamador siempre tenga el historial actualizado después del retorno.

    Retorna
    -------
    str
        La respuesta final del agente.
    """
    # -- Cliente Bedrock
    client = boto3.client("bedrock-runtime", region_name="us-east-1")

    # -- Historial de mensajes
    #    Si el llamador pasa una lista externa, la reutilizamos anadiendo la
    #    nueva tarea. Si es None, iniciamos un historial fresco.
    #    messages[0] = ancla protegida (nunca eliminada por compress_context)
    if messages is None:
        # Historial fresco: ancla + primera tarea
        messages_local: list[dict] = [
            {
                "role": "user",
                "content": (
                    "[SISTEMA] Éste es el ancla de contexto protegida. "
                    "No eliminar este mensaje durante la compresión.\n\n"
                    f"TAREA ORIGINAL:\n{task}"
                )
            },
            {
                "role": "user",
                "content": task
            }
        ]
        # Rellenamos la lista externa si se pasó vacía o creamos una interna
        messages = messages_local
    else:
        if len(messages) == 0:
            # Lista externa vacía: inicializar con ancla
            messages.append({
                "role": "user",
                "content": (
                    "[SISTEMA] Éste es el ancla de contexto protegida. "
                    "No eliminar este mensaje durante la compresión.\n\n"
                    f"TAREA ORIGINAL:\n{task}"
                )
            })
        # Agregar nueva tarea al historial compartido
        messages.append({"role": "user", "content": task})

    paso = 0
    respuesta_final: str = "(El agente no produjo una respuesta final)"

    print(f"\n{'='*60}")
    print(" AGENTE DE CÓDIGO INICIADO")
    print(f" Tarea: {task[:80]}{'...' if len(task) > 80 else ''}")
    print(f" Compresión: {'ACTIVADA' if enable_compression else 'DESACTIVADA'}")
    print(f"{'='*60}\n")

    while True:
        paso += 1
        print(f"\n--- Paso {paso} ---")

        # 1. Comprimir contexto si es necesario
        if enable_compression:
            messages[:] = maybe_compress(messages, client)

        # 2. Construir lista de mensajes para la API
        #    El system prompt se envía separado; pasamos messages[1:] solamente.
        #    messages[0] es el ancla local, se excluye de la llamada API.
        api_messages = messages[1:]

        # 3. Llamar al LLM desarrollador
        try:
            response = _invoke_developer(client, api_messages)
        except Exception as exc:
            msg_error = f"[ERROR LLM] {exc}"
            print(msg_error)
            return msg_error

        motivo_parada: str = response.get("stop_reason", "")
        bloques_contenido: list[dict] = response.get("content", [])

        # 4. Imprimir pensamiento / texto del asistente
        for bloque in bloques_contenido:
            if bloque.get("type") == "text":
                print(f"[ASISTENTE]: {bloque['text'][:300]}")

        # 5. Agregar respuesta del asistente al historial
        messages.append({"role": "assistant", "content": bloques_contenido})

        # 6. Verificar condición de parada
        if motivo_parada == "end_turn":
            for bloque in bloques_contenido:
                if bloque.get("type") == "text":
                    respuesta_final = bloque["text"]
                    break
            print(f"\n{'='*60}")
            print(" AGENTE FINALIZADO")
            print(f"{'='*60}")
            break

        # 7. Manejar llamadas a herramientas
        if motivo_parada == "tool_use":
            resultados_herramientas: list[dict] = []
            for bloque in bloques_contenido:
                if bloque.get("type") != "tool_use":
                    continue
                nombre_tool = bloque["name"]
                entrada_tool = bloque.get("input", {})
                id_tool = bloque["id"]

                print(f"[LLAMADA HERRAMIENTA] {nombre_tool}({json.dumps(entrada_tool)[:120]})")
                texto_resultado = _dispatch_tool(nombre_tool, entrada_tool)
                print(f"[RESULTADO HERRAMIENTA] {texto_resultado[:200]}")

                resultados_herramientas.append({
                    "type": "tool_result",
                    "tool_use_id": id_tool,
                    "content": texto_resultado,
                })

            # Agregar resultados de herramientas como mensaje del usuario
            messages.append({"role": "user", "content": resultados_herramientas})
            continue

        # 8. Motivo de parada inesperado
        print(f"[AVISO] Motivo de parada inesperado: {motivo_parada!r}. Deteniendo bucle.")
        break

    tokens_usados = count_tokens(messages)
    print(f"\n[INFO] Tokens aproximados en el historial final: {tokens_usados:,}")
    return respuesta_final
