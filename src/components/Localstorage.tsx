import type { Todo } from "../typescript/interface/todo.interface"

export const getFromLocalData = ()=>{
  const data = localStorage.getItem("todos")
  return data ? JSON.parse(data) : [
    {
      id: 1,
      task: "Walk",
      checked: false,
    },
    {
      id: 2,
      task: "Cook",
      checked: false,
    },
  ]
}

export const saveToLocalStorage = (todoList: Todo[])=>{
    localStorage.setItem("todos", JSON.stringify(todoList))
  }