
import "./App.css";
import { CalendarCheck } from "lucide-react";
import TodoForm from "./components/TodoForm";


function App() {
  

  return (
    <>
      <div className="m-auto  flex flex-col   items-center mt-14  w-[530px] p-6 shadow-2xl rounded-xl shadow-gray-400 border-2 border-sky-100 ">
        <h1 className="text-3xl text-pink-800 font-bold flex items-center ml-[-250px]">
          <CalendarCheck className="size-7 mr-2 text-pink-700 font-bold" />
          TO-DO-LIST
        </h1>
        <TodoForm />
        
      </div>
    </>
  );
}

export default App;
