import { useDispatch } from "react-redux";
import { removeTodo } from "../features/todoSlice";

function TodoItem({ todo }) {
  const dispatch = useDispatch();

  return (
    <li>
      {todo.text}
      <button onClick={() => dispatch(removeTodo(todo.id))}>
        CANCEL
      </button>
    </li>
  );
}

export default TodoItem;
