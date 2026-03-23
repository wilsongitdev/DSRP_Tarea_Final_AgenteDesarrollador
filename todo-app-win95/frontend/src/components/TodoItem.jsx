import React from 'react'

function TodoItem({ todo, onEdit, onDelete, onToggle }) {
  // Determine dot color based on priority
  let dotColor = 'orange' // Normal
  if (todo.priority === 'Alta' || todo.priority === 'High') dotColor = 'red' // Alta
  else if (todo.priority === 'Baja' || todo.priority === 'Low') dotColor = 'green' // Baja

  const dateStr = todo.created_at ? new Date(todo.created_at).toLocaleDateString('es-ES', {
    year: '2-digit', month: '2-digit', day: '2-digit'
  }) : ''

  return (
    <tr className="todo-row" style={{ opacity: todo.completed ? 0.6 : 1 }}>
      <td style={{ textAlign: 'center' }}>
        <input 
          type="checkbox" 
          checked={todo.completed} 
          onChange={() => onToggle(todo.id)} 
        />
      </td>
      <td>
        <div style={{ fontWeight: 'bold', fontSize: '13px', marginBottom: '2px', textDecoration: todo.completed ? 'line-through' : 'none' }}>{todo.title}</div>
        <div style={{ color: '#666', fontSize: '11px' }}>{todo.description || 'Sin descripción'}</div>
      </td>
      <td style={{ textAlign: 'center' }}>
        <span className="priority-dot" style={{ background: dotColor, boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.3), inset 1px 1px 2px rgba(255,255,255,0.8)' }}></span>
      </td>
      <td style={{ textAlign: 'center', color: '#333' }}>
        {dateStr}
      </td>
      <td style={{ textAlign: 'center' }}>
        <div style={{ display: 'flex', gap: '4px', justifyContent: 'center' }}>
          <button className="win95-btn" style={{ padding: '0 4px' }} onClick={() => onEdit(todo)} title="Editar">✏️</button>
          <button className="win95-btn" style={{ padding: '0 4px' }} onClick={() => onDelete(todo.id)} title="Eliminar">🗑️</button>
        </div>
      </td>
    </tr>
  )
}

export default TodoItem