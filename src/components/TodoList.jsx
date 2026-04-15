import React from 'react'
import { useRecoilValue } from 'recoil'
import { filteredTodosSelector } from '../selectors/filteredTodosSelector'
import TodoItem from './TodoItem'

export default function TodoList() {
  const todos = useRecoilValue(filteredTodosSelector)

  if (!todos.length) return <p className="empty">Nenhuma tarefa</p>

  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  )
}
