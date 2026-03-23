import React, { useState, useEffect } from 'react'

function StatusBar({ completedCount, totalCount, filteredCount }) {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const getStatusMessage = () => {
    if (totalCount === 0) {
      return "No hay tareas creadas"
    }
    
    if (completedCount === totalCount) {
      return "¡Todas las tareas completadas! 🎉"
    }
    
    return `${completedCount} de ${totalCount} tareas completadas`
  }

  const getProgressPercentage = () => {
    if (totalCount === 0) return 0
    return Math.round((completedCount / totalCount) * 100)
  }

  const formatTime = () => {
    return currentTime.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  const formatDate = () => {
    return currentTime.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="win10-status-bar">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          {/* Progress Info */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v6a2 2 0 002 2h6a2 2 0 002-2V7a2 2 0 00-2-2H9z"/>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m9 12 2 2 4-4"/>
              </svg>
              <span className="text-lg font-medium">{getStatusMessage()}</span>
            </div>
            
            {totalCount > 0 && (
              <div className="flex items-center gap-3">
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-300 ease-out"
                    style={{ width: `${getProgressPercentage()}%` }}
                  ></div>
                </div>
                <span className="text-lg font-semibold text-blue-600">
                  {getProgressPercentage()}%
                </span>
              </div>
            )}
          </div>
          
          {/* Filter Info */}
          {filteredCount !== totalCount && (
            <div className="flex items-center gap-2 text-gray-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z"/>
              </svg>
              <span className="text-sm">
                Mostrando {filteredCount} de {totalCount} tareas
              </span>
            </div>
          )}
        </div>
        
        {/* Date and Time */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-lg font-semibold text-gray-700">
              {formatTime()}
            </div>
            <div className="text-sm text-gray-500 capitalize">
              {formatDate()}
            </div>
          </div>
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StatusBar