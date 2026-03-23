import React, { useState, useEffect } from 'react'

function StatusBar({ completedCount, totalCount, percentage }) {
  const [time, setTime] = useState('20:20')

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }))
    }, 60000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="win95-statusbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '13px' }}>📊</span>
        <span>
          <strong>{completedCount} de {totalCount}</strong> tareas completadas 
          <span style={{ color: '#666', marginLeft: '6px' }}>({percentage}% completado)</span>
        </span>
      </div>
      <div className="status-panel">
        <span>🕒</span> {time}
      </div>
    </div>
  )
}

export default StatusBar