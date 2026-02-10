import { useSelector } from "react-redux";
import TodoItem from "../components/TodoItem";

function Home() {
  const todos = useSelector((state) => state.todos.list);

  return (
    <div>
      <h2>Home Page</h2>
      <ul>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </div>
  );
}

export default Home;
