import React, { useState } from 'react'

function TodoForm({ todo, onSubmit, onCancel, isEditing = false }) {
  const [title, setTitle] = useState(todo ? todo.title : '')
  const [description, setDescription] = useState(todo ? todo.description : '')
  const [priority, setPriority] = useState(todo ? todo.priority : 'Normal')
  
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    onSubmit({ title, description, priority })
  }

  return (
    <div className="modal-overlay">
      <div className="win95-window" style={{ width: '400px' }}>
        <div className="win95-titlebar">
          <div className="titlebar-text">
            <span>{isEditing ? 'Editar Tarea' : 'Nueva Tarea'}</span>
          </div>
          <div className="titlebar-controls">
            <button className="win95-btn win95-titlebar-button" onClick={onCancel}>X</button>
          </div>
        </div>
        
        <div className="win95-content">
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Título:</label>
              <input 
                type="text" 
                value={title} 
                onChange={e => setTitle(e.target.value)} 
                required 
                autoFocus
                style={{ padding: '4px', border: '2px solid', borderColor: '#808080 #ffffff #ffffff #808080' }} 
              />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Descripción:</label>
              <textarea 
                value={description} 
                onChange={e => setDescription(e.target.value)} 
                rows="4" 
                style={{ padding: '4px', border: '2px solid', borderColor: '#808080 #ffffff #ffffff #808080', resize: 'none' }} 
              />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Prioridad:</label>
              <select value={priority} onChange={e => setPriority(e.target.value)} style={{ padding: '4px', border: '2px solid', borderColor: '#808080 #ffffff #ffffff #808080' }}>
                <option value="Alta">Alta</option>
                <option value="Normal">Normal</option>
                <option value="Baja">Baja</option>
              </select>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '10px' }}>
              <button type="submit" className="win95-btn">Aceptar</button>
              <button type="button" className="win95-btn" onClick={onCancel}>Cancelar</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default TodoForm