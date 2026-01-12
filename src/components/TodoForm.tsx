import { useState, type ChangeEvent, type FormEvent } from "react";
import type { Todo } from "../typescript/interface/todo.interface";
import ListData from "./ListData";
import { getFromLocalData, saveToLocalStorage } from "./Localstorage";

const TodoForm = () => {
  const [todoList, setTodoList] = useState<Todo[]>(getFromLocalData);

  const [formData, setFormData] = useState<string>("");
  const [isEdit, setIsEdit] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null)

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData(e.target.value);
    setError(null)
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (formData === "") return;

    const findDataTodo = todoList.find(
      (item) => item.task.toLowerCase() === formData.toLowerCase() && item.id !== isEdit
    );
    if (findDataTodo) {
      setFormData("");
      setError("Task already exits!")
      return;
    }

    if (isEdit !== null) {
      const newTodoList = todoList.map((item) => {
        return item.id === isEdit ? { ...item, task: formData } : item;
      });
      // console.log(newTodoList)
      setTodoList(newTodoList);
      setIsEdit(null);
    } else {
      setTodoList((prev) => [
        ...prev,
        { id: Date.now(), task: formData, checked: false },
      ]);
      
    }
    setError(null)
    setFormData("");
  };

  const handleEdit = (id: number) => {
    const todoData = todoList.find((item) => item.id === id);
    // console.log(todoData)
    if (!todoData) return;
    setFormData(todoData.task);
    setIsEdit(id);
  };

  const handleDelete = (id: number) => {
    const filteredTodoList = todoList.filter((item) => item.id !== id);
    setTodoList(filteredTodoList);
  };

  const handleClick = (id: number) => {
    const findTodo = todoList.map((item) => {
      return item.id === id ? { ...item, checked: !item.checked } : item;
    });
    setTodoList(findTodo);
  };

  saveToLocalStorage(todoList);

  return (
    <>
      <form onSubmit={handleSubmit} className="mt-8 relative">
        <input
          className="outline-none w-[450px] border-2 text-xl border-gray-200 p-2 rounded-md hover:shadow-sm  hover:border-sky-200 hover:shadow-sky-300 "
          value={formData}
          type="text"
          id="input"
          name="input"
          placeholder="Enter Task here...."
          onChange={handleChange}
        />
       {error && <p className="text-red-500 ">{error}</p>}
        <button
          type="submit"
          className="bg-sky-400 px-5 py-3 rounded-md  text-white font-bold absolute  right-0 top-0 hover:bg-sky-500 hover:shadow-md hover:shadow-sky-300 focus:ring-2 focus:outline-none focus:ring-sky-400"
        >
          {isEdit === null ? "Add" : "Edit"}
        </button>
      </form>

      <ListData
        handleEdit={handleEdit}
        handleDelete={handleDelete}
        handleClick={handleClick}
        todoList={todoList}
      />
    </>
  );
};

export default TodoForm;
