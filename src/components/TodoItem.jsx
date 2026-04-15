import React from 'react'
import { useRecoilState } from 'recoil'
import { todosAtom } from '../atoms/todosAtom'

export default function TodoItem({ todo }) {
  const [todos, setTodos] = useRecoilState(todosAtom)

  function toggle() {
    setTodos(todos.map(t => (t.id === todo.id ? { ...t, completed: !t.completed } : t)))
  }

  function remove() {
    setTodos(todos.filter(t => t.id !== todo.id))
  }

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <label>
        <input type="checkbox" checked={todo.completed} onChange={toggle} />
        <span className="text">{todo.text}</span>
      </label>
      <button className="remove" onClick={remove}>Remover</button>
    </li>
  )
}
