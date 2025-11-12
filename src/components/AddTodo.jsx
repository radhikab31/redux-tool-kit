import React from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";
export default function AddTodo() {

    const [input, setInput] = React.useState("");
    const dispatch = useDispatch();

    const addTodoHandler = (e) => {
        e.preventDefault()
        dispatch(addTodo(input));
        setInput("");
    }
  return (
    <div>
        <h1 className="text-xl text-center">Add Todo</h1>
      <form className="bg-zinc-800 p-2.5 items-center flex gap-2.5 m-2" onSubmit={addTodoHandler}>
        <input className="p-2 rounded-lg bg-zinc-600 text-zinc-300 outline-none"
        type="text" 
        placeholder="Enter todo" 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        />
        {input.trim() === "" ? null :
        <button className="bg-[url(./assets/add.png)] bg-no-repeat bg-contain size-[30px] p-2 rounded-lg hover:cursor-pointer" type="submit"></button>
        }
      </form>
    </div>
  );
}
