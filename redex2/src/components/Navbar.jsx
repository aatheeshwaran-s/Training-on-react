import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ marginBottom: "20px" }}>
    <Link to="/">Home</Link>  | |{" "}
    <Link to="/item">Add Todo</Link>  |  |  {" "}
    <Link to="/about">About</Link>
    </nav>
  );
}

export default Navbar;
