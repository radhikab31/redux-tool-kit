import React, {use} from "react";
import {useSelector, useDispatch} from "react-redux";
import {removeTodo, updateTodo} from "../features/todo/todoSlice";
export default function Todos() {
  const [showEdit, setShowEdit] = React.useState(false);
  const [text, setText] = React.useState("");
  const [id, setId] = React.useState(null);
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const updateTodoHandler = (id) => {
    console.log("updating todo", id, text);
    // e.preventDefault();
    if (text.trim() === "") return;
    dispatch(updateTodo({id, text}));
    setText("");
    setShowEdit(false);
    console.log(todos)
  };

  return (
    <div>
      <h1 className="text-xl text-center">Todo List</h1>
      {todos.map((todo) => (
        <li className="m-2 bg-zinc-800 p-2 rounded w-100 flex items-center gap-2.5 justify-between" key={todo.id}>
          <p className="text-lg text-center">{todo.text}</p>
          <div className="flex gap-2.5">
            <button className="bg-[url(./assets/delete.png)] bg-no-repeat bg-contain size-[30px] hover:text-black p-2 rounded-lg hover:cursor-pointer" onClick={() => dispatch(removeTodo(todo.id))}></button>
            <button className="bg-[url(./assets/edit.png)] bg-no-repeat bg-contain size-[30px] hover:text-black p-2 rounded-lg hover:cursor-pointer" onClick={() => {setShowEdit(true); setId(todo.id)}}></button>
          </div>
        </li>
      ))}
      {showEdit ? (
            <div className="absolute bg-pink-300 text-black p-2 rounded-lg left-3/4">
              <textarea className="resize-none outline-none" placeholder="Enter the updated todo.." rows="3" value={text} onChange={(e) => setText(e.target.value)}></textarea>
              <button className="bg-[url(./assets/save.png)] bg-no-repeat bg-contain size-[30px] hover:text-black p-2 rounded-lg hover:cursor-pointer" onClick={()=> updateTodoHandler(id)}></button>
            </div>
          ) : null}
    </div>
  );
}
