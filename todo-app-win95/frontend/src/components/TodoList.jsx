import React from 'react'
import TodoItem from './TodoItem'

function TodoList({ todos, onEdit, onDelete, onToggle }) {
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th style={{ width: '40px', textAlign: 'center' }}>✓</th>
            <th>Título</th>
            <th style={{ width: '100px', textAlign: 'center' }}>Prioridad</th>
            <th style={{ width: '100px', textAlign: 'center' }}>Creada</th>
            <th style={{ width: '100px', textAlign: 'center' }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {todos.map((todo) => (
            <TodoItem 
              key={todo.id} 
              todo={todo} 
              onEdit={onEdit}
              onDelete={onDelete} 
              onToggle={onToggle} 
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TodoList