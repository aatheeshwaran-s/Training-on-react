import { useSelector } from "react-redux";

function About() {
  const count = useSelector(
    (state) => state.todos.list.length
  );

  return (
    <div>
      <h2>About Page</h2>
      <p>Total Todos: {count}</p>
    </div>
  );
}

export default About;
