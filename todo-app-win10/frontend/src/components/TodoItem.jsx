import React, { useState } from 'react'

function TodoItem({ todo, onEdit, onDelete, onToggle, index }) {
  const [isDeleting, setIsDeleting] = useState(false)

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('es-ES', { 
      day: '2-digit', 
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-500'
      case 'low': return 'text-green-500'
      default: return 'text-orange-500'
    }
  }

  const getPriorityLabel = (priority) => {
    switch (priority) {
      case 'high': return 'Alta'
      case 'low': return 'Baja'
      default: return 'Normal'
    }
  }

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': 
        return (
          <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        )
      case 'low':
        return (
          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
          </svg>
        )
      default:
        return (
          <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4"/>
          </svg>
        )
    }
  }

  const handleDelete = async () => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta tarea?')) {
      setIsDeleting(true)
      try {
        await onDelete(todo.id)
      } catch (error) {
        setIsDeleting(false)
      }
    }
  }

  return (
    <div 
      className={`win10-card p-5 transition-all duration-300 ${
        todo.completed ? 'opacity-60' : ''
      } ${
        todo.priority === 'high' ? 'priority-high' : 
        todo.priority === 'low' ? 'priority-low' : 'priority-normal'
      } ${isDeleting ? 'opacity-50 pointer-events-none' : ''}`}
      style={{ 
        animationDelay: `${index * 50}ms`,
        animation: 'fadeIn 0.3s ease-out forwards'
      }}
    >
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <div className="flex-shrink-0 mt-1">
          <input
            type="checkbox"
            className="win10-checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
          />
        </div>
        
        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h3 className={`text-xl font-medium mb-2 ${
                todo.completed ? 'completed-task text-gray-500' : 'text-gray-800'
              }`}>
                {todo.title}
              </h3>
              
              {todo.description && (
                <p className={`text-lg mb-3 ${
                  todo.completed ? 'completed-task text-gray-400' : 'text-gray-600'
                }`}>
                  {todo.description}
                </p>
              )}
              
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  {getPriorityIcon(todo.priority)}
                  <span className={`font-medium ${getPriorityColor(todo.priority)}`}>
                    {getPriorityLabel(todo.priority)}
                  </span>
                </div>
                
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <span>{formatDate(todo.created_at)}</span>
                </div>
              </div>
            </div>
            
            {/* Actions */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                className="win10-button p-3 hover:bg-blue-50"
                onClick={() => onEdit(todo)}
                title="Editar tarea"
                disabled={isDeleting}
              >
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                </svg>
              </button>
              
              <button
                className="win10-button p-3 hover:bg-red-50"
                onClick={handleDelete}
                title="Eliminar tarea"
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <div className="w-5 h-5 animate-spin rounded-full border-2 border-red-300 border-t-red-600"></div>
                ) : (
                  <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TodoItem