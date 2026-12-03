import { useState } from "react";
import TodoList from "../components/TodoList";

function TodoPage(props) {

  const [input, setInput] = useState("");

  function handleSubmit(e) {

    e.preventDefault();

    if (input.trim() === "") {
      return;
    }

    props.addTodo(input.trim());

    setInput("");
  }

  return (
    <div className="todo-page">

      <h1>My Tasks</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter a new task"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button type="submit">
          Add Task
        </button>

      </form>

      <div className="stats">

        <p>Total: {props.todos.length}</p>

        <p>
          Completed: {
            props.todos.filter(todo => todo.completed).length
          }
        </p>

        <p>
          Pending: {
            props.todos.filter(todo => !todo.completed).length
          }
        </p>

      </div>

      <TodoList
        todos={props.todos}
        deleteTodo={props.deleteTodo}
        toggleTodo={props.toggleTodo}
      />

    </div>
  );
}

export default TodoPage;