import React from 'react'

function MenuBar({ onNewTodo, onRefresh }) {
  return (
    <div className="win95-menubar">
      <span onClick={onNewTodo}><u>A</u>rchivo</span>
      <span onClick={onRefresh}><u>A</u>ctualizar</span>
      <span><u>V</u>er</span>
      <span>A<u>y</u>uda</span>
    </div>
  )
}

export default MenuBar