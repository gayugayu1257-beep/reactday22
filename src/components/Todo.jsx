import { useDispatch, useSelector } from "react-redux";
import { addTodo, removeTodo } from "../features/todoSlice";
import { useState } from "react";

export default function Todo(){
  const todos = useSelector(s=>s.todos);
  const dispatch = useDispatch();
  const [text,setText]=useState("");

  return(
    <>
      <input onChange={(e)=>setText(e.target.value)}/>
      <button onClick={()=>dispatch(addTodo(text))}>Add</button>

      <ul>
        {todos.map(todo=>
          <li key={todo.id}>
            {todo.text}
            <button onClick={()=>dispatch(removeTodo(todo.id))}>
              X
            </button>
          </li>
        )}
      </ul>
    </>
  );
}
