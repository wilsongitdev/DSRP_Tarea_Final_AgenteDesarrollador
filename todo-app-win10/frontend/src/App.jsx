import React, { useState, useEffect } from 'react'
import TodoList from './components/TodoList'
import TodoForm from './components/TodoForm'
import Header from './components/Header'
import StatusBar from './components/StatusBar'
import * as todoService from './services/todoService'

function App() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingTodo, setEditingTodo] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all') // all, pending, completed

  useEffect(() => {
    loadTodos()
  }, [])

  const loadTodos = async () => {
    try {
      setLoading(true)
      const fetchedTodos = await todoService.getTodos()
      setTodos(fetchedTodos)
    } catch (err) {
      setError('Error al cargar las tareas')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateTodo = async (todoData) => {
    try {
      const newTodo = await todoService.createTodo(todoData)
      setTodos([...todos, newTodo])
      setShowForm(false)
      setError(null)
    } catch (err) {
      setError('Error al crear la tarea')
      console.error(err)
    }
  }

  const handleUpdateTodo = async (id, todoData) => {
    try {
      const updatedTodo = await todoService.updateTodo(id, todoData)
      setTodos(todos.map(todo => todo.id === id ? updatedTodo : todo))
      setEditingTodo(null)
      setError(null)
    } catch (err) {
      setError('Error al actualizar la tarea')
      console.error(err)
    }
  }

  const handleDeleteTodo = async (id) => {
    try {
      await todoService.deleteTodo(id)
      setTodos(todos.filter(todo => todo.id !== id))
      setError(null)
    } catch (err) {
      setError('Error al eliminar la tarea')
      console.error(err)
    }
  }

  const handleToggleTodo = async (id) => {
    try {
      const updatedTodo = await todoService.toggleTodo(id)
      setTodos(todos.map(todo => todo.id === id ? updatedTodo : todo))
      setError(null)
    } catch (err) {
      setError('Error al cambiar el estado de la tarea')
      console.error(err)
    }
  }

  // Filtrar todos
  const filteredTodos = todos.filter(todo => {
    const matchesSearch = todo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (todo.description && todo.description.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesFilter = 
      filterStatus === 'all' ||
      (filterStatus === 'pending' && !todo.completed) ||
      (filterStatus === 'completed' && todo.completed)
    
    return matchesSearch && matchesFilter
  })

  const completedCount = todos.filter(todo => todo.completed).length
  const totalCount = todos.length

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <div className="win10-app fade-in">
          <Header 
            onNewTodo={() => setShowForm(true)}
            onRefresh={loadTodos}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filterStatus={filterStatus}
            onFilterChange={setFilterStatus}
          />

          <div className="p-6">
            {error && (
              <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-400 rounded-lg fade-in">
                <div className="flex items-center">
                  <svg className="w-6 h-6 text-red-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <p className="text-red-800 text-lg">{error}</p>
                  <button 
                    className="ml-auto win10-button"
                    onClick={() => setError(null)}
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}

            {loading ? (
              <div className="text-center py-16">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                <p className="text-xl text-gray-600">Cargando tareas...</p>
              </div>
            ) : (
              <>
                <TodoList
                  todos={filteredTodos}
                  onEdit={setEditingTodo}
                  onDelete={handleDeleteTodo}
                  onToggle={handleToggleTodo}
                  searchTerm={searchTerm}
                />
              </>
            )}
          </div>

          <StatusBar 
            completedCount={completedCount}
            totalCount={totalCount}
            filteredCount={filteredTodos.length}
          />
        </div>

        {/* Modales */}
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
    </div>
  )
}

export default App