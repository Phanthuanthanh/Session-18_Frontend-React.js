import "./TodoApp.css";

interface Todo {
  id: number;
  text: string;
}

interface Props {
  todo: Todo;
  onRemove: (id: number) => void;
}

export default function TodoItem({ todo, onRemove }: Props) {
  return (
    <li className="todo-item">
      <span>{todo.text}</span>
      <button onClick={() => onRemove(todo.id)}>Xóa</button>
    </li>
  );
}
