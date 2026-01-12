import { CircleCheckBig, Pencil, Trash, X } from "lucide-react";
import type React from "react";
import type { TodoListProps } from "../typescript/interface/todo.interface";

const ListData: React.FC<TodoListProps> = ({
  handleEdit,
  handleDelete,
  handleClick,
  todoList,
}) => {
  return (
    <>
      <ul className="mt-4">
        {todoList?.map((item, index) => {
          return (
            <li
              className={` bg-sky-50 border-2 border-sky-100   m-2 w-[450px] font-bold p-2 rounded-md flex items-center hover:shadow-md hover:shadow-sky-300 relative`}
              key={item.id || index}
            >
              <button onClick={() => handleClick(item.id)}>
                {item.checked ? (
                  <CircleCheckBig className="text-green-500 font-bold size-6" />
                ) : (
                  <X className="text-red-500 font-bold size-6" />
                )}
              </button>
              &nbsp; &nbsp;
              <span
                className={` ${item.checked ? "line-through" : "none"} text-lg`}
              >
                {item.task}
              </span>{" "}
              <button
                className=" p-2 rounded-full absolute right-12 "
                onClick={() => handleEdit(item.id)}
              >
                <Pencil className="text-yellow-600 size-6" />
              </button>
              <button
                className=" p-2 rounded-full absolute right-2"
                onClick={() => handleDelete(item.id)}
              >
                <Trash className="text-red-600 size-6" />
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
};

export default ListData;
