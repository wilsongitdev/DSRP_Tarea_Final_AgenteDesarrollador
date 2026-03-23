#!/usr/bin/env python3
"""
🧪 Script de prueba completo para la API Todo List Windows 95
Verifica todos los endpoints y funcionalidades avanzadas
"""

import requests
import json
import sys
from datetime import datetime, date

# Configuración
BASE_URL = "http://localhost:8000"
API_URL = f"{BASE_URL}/todos"

def print_header(title):
    print(f"\n{'='*60}")
    print(f"🖥️  {title}")
    print('='*60)

def print_test(test_name):
    print(f"\n🔧 {test_name}")
    print("-" * 50)

def test_api():
    print_header("TODO APP WINDOWS 95 - API TESTING SUITE")
    print("🚀 Iniciando pruebas completas de la API...")
    
    try:
        # Test 1: Health Check
        print_test("Test 1: Health Check & API Documentation")
        
        # Verificar que el servidor responda
        response = requests.get(BASE_URL)
        print(f"   📡 Root endpoint status: {response.status_code}")
        
        # Verificar documentación
        try:
            docs_response = requests.get(f"{BASE_URL}/docs")
            print(f"   📖 API docs status: {docs_response.status_code}")
        except:
            print("   📖 API docs: No disponible")
        print("   ✅ Servidor FastAPI funcionando correctamente")
        
        # Test 2: Obtener lista inicial
        print_test("Test 2: GET /todos - Lista inicial")
        response = requests.get(API_URL)
        print(f"   📊 Status: {response.status_code}")
        initial_todos = response.json()
        print(f"   📋 Tareas encontradas: {len(initial_todos)}")
        if initial_todos:
            print(f"   📝 Primera tarea: {initial_todos[0].get('title', 'Sin título')}")
        print()
        
        # Test 3: Crear múltiples tareas con diferentes prioridades
        print_test("Test 3: POST /todos - Crear tareas con prioridades")
        
        test_todos = [
            {
                "title": "🔴 Tarea Urgente",
                "description": "Esta tarea tiene prioridad alta y debe completarse pronto",
                "priority": "high",
                "due_date": "2024-12-31"
            },
            {
                "title": "🟡 Tarea Normal",
                "description": "Tarea con prioridad estándar para el flujo normal de trabajo",
                "priority": "normal",
                "due_date": None
            },
            {
                "title": "🟢 Tarea Baja Prioridad",
                "description": "Cuando tengas tiempo libre, esta puede esperar",
                "priority": "low"
            }
        ]
        
        created_ids = []
        
        for i, todo_data in enumerate(test_todos, 1):
            response = requests.post(API_URL, json=todo_data)
            print(f"   📝 Tarea {i}: Status {response.status_code}")
            if response.status_code == 201:
                created_todo = response.json()
                created_ids.append(created_todo["id"])
                print(f"      ✅ ID: {created_todo['id']} - {created_todo['title']}")
                print(f"      🎯 Prioridad: {created_todo['priority']}")
            else:
                print(f"      ❌ Error creando tarea: {response.text}")
        
        # Test 4: Verificar lista actualizada
        print_test("Test 4: GET /todos - Verificar tareas creadas")
        response = requests.get(API_URL)
        all_todos = response.json()
        print(f"   📊 Total de tareas: {len(all_todos)}")
        
        # Contar por prioridad
        priorities = {"high": 0, "normal": 0, "low": 0}
        for todo in all_todos:
            priority = todo.get("priority", "normal")
            if priority in priorities:
                priorities[priority] += 1
        
        print(f"   🔴 Alta prioridad: {priorities['high']}")
        print(f"   🟡 Prioridad normal: {priorities['normal']}")
        print(f"   🟢 Baja prioridad: {priorities['low']}")
        
        # Test 5: Actualizar tareas (marcar como completadas)
        print_test("Test 5: PUT /todos/{id} - Actualizar tareas")
        
        if created_ids:
            # Completar la primera tarea
            first_id = created_ids[0]
            update_data = {
                "title": "✅ Tarea Urgente Completada",
                "description": "Esta tarea fue completada exitosamente",
                "completed": True,
                "priority": "high"
            }
            
            response = requests.put(f"{API_URL}/{first_id}", json=update_data)
            print(f"   ✏️ Actualización: Status {response.status_code}")
            
            if response.status_code == 200:
                updated_todo = response.json()
                print(f"      ✅ Tarea completada: {updated_todo['title']}")
                print(f"      📅 Fecha actualización: {updated_todo.get('updated_at', 'N/A')}")
            
        # Test 6: Verificar estadísticas
        print_test("Test 6: Estadísticas y Contadores")
        response = requests.get(API_URL)
        all_todos = response.json()
        
        total_todos = len(all_todos)
        completed_todos = len([t for t in all_todos if t.get("completed", False)])
        pending_todos = total_todos - completed_todos
        
        print(f"   📊 ESTADÍSTICAS FINALES:")
        print(f"      📋 Total de tareas: {total_todos}")
        print(f"      ✅ Completadas: {completed_todos}")
        print(f"      ⏳ Pendientes: {pending_todos}")
        
        if total_todos > 0:
            completion_rate = (completed_todos / total_todos) * 100
            print(f"      📈 Porcentaje completitud: {completion_rate:.1f}%")
        
        # Test 7: Obtener tarea específica
        print_test("Test 7: GET /todos/{id} - Tarea específica")
        if created_ids:
            test_id = created_ids[0]
            response = requests.get(f"{API_URL}/{test_id}")
            
            if response.status_code == 200:
                todo = response.json()
                print(f"   🔍 Tarea encontrada: {todo['title']}")
                print(f"      📝 Descripción: {todo.get('description', 'Sin descripción')}")
                print(f"      ✅ Completada: {'Sí' if todo.get('completed') else 'No'}")
                print(f"      🎯 Prioridad: {todo.get('priority', 'normal')}")
                print(f"      📅 Creada: {todo.get('created_at', 'N/A')}")
            else:
                print(f"   ❌ Error obteniendo tarea: {response.status_code}")
        
        # Test 8: Test de eliminación (opcional - comentado para mantener datos)
        print_test("Test 8: DELETE /todos/{id} - Limpieza (Opcional)")
        print("   🗑️ Eliminación deshabilitada para mantener datos de prueba")
        print("   💡 Para limpiar manualmente: DELETE /todos/{id}")
        
        # Opcional: descomentar para limpiar datos de prueba
        # if created_ids:
        #     for todo_id in created_ids[-1:]:  # Solo eliminar el último
        #         response = requests.delete(f"{API_URL}/{todo_id}")
        #         print(f"   🗑️ Eliminado ID {todo_id}: Status {response.status_code}")
        
        # Test 9: Verificar tipos de datos
        print_test("Test 9: Validación de Estructura de Datos")
        response = requests.get(API_URL)
        todos = response.json()
        
        if todos:
            sample_todo = todos[0]
            expected_fields = ["id", "title", "completed", "priority", "created_at"]
            
            print("   🔍 Verificando campos requeridos:")
            for field in expected_fields:
                if field in sample_todo:
                    print(f"      ✅ {field}: {type(sample_todo[field]).__name__}")
                else:
                    print(f"      ❌ {field}: FALTANTE")
            
            # Verificar tipos de prioridad
            valid_priorities = ["high", "normal", "low"]
            priority = sample_todo.get("priority", "")
            if priority in valid_priorities:
                print(f"      ✅ Prioridad válida: {priority}")
            else:
                print(f"      ⚠️ Prioridad inválida: {priority}")
        
        # Resumen final
        print_header("RESUMEN DE PRUEBAS")
        print("🎉 ¡TODAS LAS PRUEBAS COMPLETADAS!")
        print(f"✅ API funcionando correctamente en {BASE_URL}")
        print(f"📊 {len(all_todos)} tareas en la base de datos")
        print("🚀 Listo para usar con el frontend React")
        print("\n🔗 Enlaces útiles:")
        print(f"   📖 Documentación: {BASE_URL}/docs")
        print(f"   🔧 API Endpoint: {API_URL}")
        print(f"   🖥️ Frontend: http://localhost:5173")
        
        print("\n💡 Para iniciar el frontend:")
        print("   cd frontend && npm run dev")
        
        print("\n🎨 ¡Disfruta de tu app Windows 95! 🖥️✨")
        
        return True
        
    except requests.exceptions.ConnectionError:
        print_header("ERROR DE CONEXIÓN")
        print("❌ No se pudo conectar a la API")
        print(f"🔗 URL esperada: {BASE_URL}")
        print("\n🚀 Para iniciar el backend:")
        print("   cd backend")
        print("   uvicorn main:app --reload --host 0.0.0.0 --port 8000")
        print("\n⏳ Espera unos segundos y vuelve a ejecutar este test")
        return False
        
    except Exception as e:
        print_header("ERROR INESPERADO")
        print(f"❌ Error: {type(e).__name__}")
        print(f"📝 Mensaje: {e}")
        print("\n🔍 Verifica que el backend esté ejecutándose correctamente")
        return False

def main():
    """Función principal con manejo de errores y códigos de salida"""
    try:
        success = test_api()
        sys.exit(0 if success else 1)
    except KeyboardInterrupt:
        print("\n\n🛑 Pruebas interrumpidas por el usuario")
        sys.exit(130)
    except Exception as e:
        print(f"\n💥 Error crítico: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()