import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import TodoPage from "./pages/TodoPage";

function App() {

  const [todos, setTodos] = useState([]);

  function addTodo(text) {

    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };

    setTodos(prev => [...prev, newTodo]);
  }

  function deleteTodo(id) {

    setTodos(prev =>
      prev.filter(todo => todo.id !== id)
    );
  }

  function toggleTodo(id) {

    setTodos(prev =>
      prev.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }

  return (
    <div>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/todos"
          element={
            <TodoPage
              todos={todos}
              addTodo={addTodo}
              deleteTodo={deleteTodo}
              toggleTodo={toggleTodo}
            />
          }
        />

      </Routes>

    </div>
  );
}

export default App;