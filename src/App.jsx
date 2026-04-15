import React from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import Filter from './components/Filter'

export default function App() {
  return (
    <div className="app-container">
      <h1>Lista de Tarefas</h1>
      <TodoForm />
      <Filter />
      <TodoList />
    </div>
  )
}
