import React, { useState } from 'react'
import { useRecoilState } from 'recoil'
import { todosAtom } from '../atoms/todosAtom'

export default function TodoForm() {
  const [text, setText] = useState('')
  const [todos, setTodos] = useRecoilState(todosAtom)

  function handleAdd(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return

    const newTodo = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2),
      text: trimmed,
      completed: false
    }

    setTodos([newTodo, ...todos])
    setText('')
  }

  return (
    <form className="todo-form" onSubmit={handleAdd}>
      <input
        type="text"
        placeholder="Digite uma nova tarefa"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">Adicionar</button>
    </form>
  )
}
