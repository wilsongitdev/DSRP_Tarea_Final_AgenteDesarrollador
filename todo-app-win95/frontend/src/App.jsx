import React, { useState, useEffect } from 'react'
import TodoList from './components/TodoList'
import TodoForm from './components/TodoForm'
import MenuBar from './components/MenuBar'
import StatusBar from './components/StatusBar'
import * as todoService from './services/todoService'

function App() {
  const [todos, setTodos] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingTodo, setEditingTodo] = useState(null)

  useEffect(() => {
    loadTodos()
  }, [])

  const loadTodos = async () => {
    try {
      // In development against the real backend, the path needs 'api' based on the python server logs
      let fetchedTodos = []
      try {
        fetchedTodos = await todoService.getTodos()
      } catch (err) {
        // if API call fails, fetch directly via correct local endpoint
        const res = await fetch('http://localhost:8000/api/todos/')
        if (res.ok) fetchedTodos = await res.json()
      }
      setTodos(fetchedTodos)
    } catch (err) {
      console.error("No se pudo cargar: ", err)
    }
  }

  const handleCreateTodo = async (todoData) => {
    try {
      const newTodo = await todoService.createTodo(todoData)
      setTodos([...todos, newTodo])
      setShowForm(false)
    } catch (err) {
      console.error(err)
    }
  }

  const handleUpdateTodo = async (id, todoData) => {
    try {
      const updatedTodo = await todoService.updateTodo(id, todoData)
      setTodos(todos.map(todo => todo.id === id ? updatedTodo : todo))
      setEditingTodo(null)
    } catch (err) {
      console.error(err)
    }
  }

  const handleDeleteTodo = async (id) => {
    try {
      await todoService.deleteTodo(id)
      setTodos(todos.filter(todo => todo.id !== id))
    } catch (err) {}
  }

  const handleToggleTodo = async (id) => {
    try {
      const updatedTodo = await todoService.toggleTodo(id)
      setTodos(todos.map(todo => todo.id === id ? updatedTodo : todo))
    } catch (err) {}
  }

  const completedCount = todos.filter(todo => todo.completed).length
  const totalCount = todos.length
  const percentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100)

  return (
    <div className="win95-window">
      {/* Title Bar */}
      <div className="win95-titlebar">
        <div className="titlebar-text">
          <span>📋 Lista de Tareas - Windows 95 Style</span>
        </div>
        <div className="titlebar-controls">
          <button className="win95-btn win95-titlebar-button">_</button>
          <button className="win95-btn win95-titlebar-button">□</button>
          <button className="win95-btn win95-titlebar-button">X</button>
        </div>
      </div>

      {/* Menu Bar */}
      <MenuBar 
        onNewTodo={() => setShowForm(true)} 
        onRefresh={loadTodos}
      />

      {/* Content Area */}
      <div className="win95-content" style={{ minHeight: '300px', maxHeight: '600px', overflowY: 'auto' }}>
        <TodoList 
          todos={todos}
          onEdit={(todo) => setEditingTodo(todo)}
          onDelete={handleDeleteTodo}
          onToggle={handleToggleTodo}
        />
        {todos.length === 0 && (
          <div style={{ textAlign: 'center', margin: '20px', color: '#666' }}>No hay tareas creadas. Ve a "Archivo > Nueva Tarea" para comenzar.</div>
        )}
      </div>

      {/* Status Bar */}
      <StatusBar 
        completedCount={completedCount}
        totalCount={totalCount}
        percentage={percentage}
      />

      {/* Modal - Create/Edit Form */}
      {showForm && (
        <TodoForm 
          onSubmit={handleCreateTodo}
          onCancel={() => setShowForm(false)}
        />
      )}

      {editingTodo && (
        <TodoForm 
          todo={editingTodo}
          onSubmit={(data) => handleUpdateTodo(editingTodo.id, data)}
          onCancel={() => setEditingTodo(null)}
          isEditing={true}
        />
      )}
    </div>
  )
}

export default App