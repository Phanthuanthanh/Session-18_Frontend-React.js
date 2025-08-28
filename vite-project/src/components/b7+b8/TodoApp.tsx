import{ useReducer, useEffect, useState } from "react";
import TodoItem from "./TodoItem";
import "./TodoApp.css";

interface Todo {
  id: number;
  text: string;
}

type Action =
  | { type: "add"; payload: string }
  | { type: "remove"; payload: number }
  | { type: "set"; payload: Todo[] };

function reducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case "add":
      return [...state, { id: Date.now(), text: action.payload }];
    case "remove":
      return state.filter((todo) => todo.id !== action.payload);
    case "set":
      return action.payload;
    default:
      return state;
  }
}

export default function TodoApp() {
  const [state, dispatch] = useReducer(reducer, []);
  const [input, setInput] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) {
      dispatch({ type: "set", payload: JSON.parse(saved) });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(state));
  }, [state]);

  const handleAdd = () => {
    if (input.trim() !== "") {
      dispatch({ type: "add", payload: input });
      setInput("");
    }
  };

  const handleRemove = (id: number) => {
    const ok = window.confirm("Bạn có chắc muốn xóa công việc này");
    if (ok) {
      dispatch({ type: "remove", payload: id });
    }
  };

  return (
    <div className="todo-container">
      <div className="input-group">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Nhập tên công việc"
        />
        <button onClick={handleAdd}>Thêm</button>
      </div>
      <ul>
        {state.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onRemove={handleRemove}
          />
        ))}
      </ul>
    </div>
  );
}
