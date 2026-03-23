import React from 'react'
import TodoItem from './TodoItem'

function TodoList({ todos, onEdit, onDelete, onToggle, searchTerm }) {
  if (todos.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="mb-6">
          <svg className="w-24 h-24 text-gray-300 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 5H7a2 2 0 00-2 2v6a2 2 0 002 2h6a2 2 0 002-2V7a2 2 0 00-2-2H9z"></path>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="m9 12 2 2 4-4"></path>
          </svg>
        </div>
        <h3 className="text-2xl font-medium text-gray-500 mb-3">
          {searchTerm ? 'No se encontraron tareas' : 'No hay tareas creadas'}
        </h3>
        <p className="text-lg text-gray-400">
          {searchTerm 
            ? `No hay tareas que coincidan con "${searchTerm}"`
            : 'Comienza creando tu primera tarea con el botón "Nueva Tarea"'
          }
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium text-gray-700">
          {todos.length} {todos.length === 1 ? 'tarea' : 'tareas'}
          {searchTerm && ` encontradas para "${searchTerm}"`}
        </h2>
      </div>
      
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggle={onToggle}
          index={index}
        />
      ))}
    </div>
  )
}

export default TodoList