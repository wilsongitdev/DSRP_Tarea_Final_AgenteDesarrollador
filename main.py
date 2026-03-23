"""
main.py
=======
Script de prueba para el Agente de Código Full-Stack.

Estructura: 2 tareas sobre el MISMO historial compartido.

  Tarea 1 — Tarea principal (app To-Do):
      El agente construye una app completa. El historial crece.

  Tarea 2 — Seguimiento de la Tarea 1:
      Solicita una modificación sobre lo ya construido.
      El historial acumulado de las 2 tareas debe llegar al tope
      y disparar la compresión Runtime Summary.
"""

import os
import sys

# Carga credenciales AWS desde el archivo .env (si existe)
try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass

# Asegura que la raíz del proyecto esté en el path
sys.path.insert(0, os.path.dirname(__file__))

from agent import run_agent

# ---------------------------------------------------------------------------
# Prompts
# ---------------------------------------------------------------------------


# Tarea 1 — App principal:
TAREA_PRINCIPAL = (
    "Crea una app de lista de tareas estilo Windows 95."
)

# Tarea 2 — Seguimiento: modifica lo creado en Tarea 2
TAREA_SEGUIMIENTO = (
    "No me gusta el estilo windows 95, cámbialo y ponle un estilo windows 10/11"
)

# ---------------------------------------------------------------------------
# Ejecución: un solo historial compartido para las 3 tareas
# ---------------------------------------------------------------------------

def main() -> None:
    sep = "=" * 65

    # Un único historial compartido entre todas las llamadas
    historial: list = []


    # ── TAREA 1: APP PRINCIPAL ───────────────────────────────────── #
    print(f"\n{sep}")
    print(" [1/2] TAREA PRINCIPAL")
    print(sep)

    resultado_1 = run_agent(
        task=TAREA_PRINCIPAL,
        enable_compression=True,
        messages=historial,          # historial
    )
    print(f"\n► Resultado:\n{resultado_1}")
    print(f"► Mensajes en historial: {len(historial)}")

    # ── TAREA 2: SEGUIMIENTO ─────────────────────────────────────── #
    print(f"\n{sep}")
    print(" [2/2] SEGUIMIENTO")
    print(" (el historial acumulado puede disparar compresión aquí)")
    print(sep)

    resultado_2 = run_agent(
        task=TAREA_SEGUIMIENTO,
        enable_compression=True,
        messages=historial,          # ← mismo historial; el agente recuerda todo
    )
    print(f"\n► Resultado:\n{resultado_2}")
    print(f"► Mensajes en historial al finalizar: {len(historial)}")


if __name__ == "__main__":
    main()
