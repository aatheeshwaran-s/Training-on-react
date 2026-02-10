import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddTodo from "./pages/AddTodo";
import About from "./pages/About";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/item" element={<AddTodo />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}

export default App;
