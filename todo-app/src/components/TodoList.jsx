import TodoItem from "./TodoItem";

function TodoList(props) {

  return (
    <div className="todo-list">

      {props.todos.length === 0 && (
        <p>No tasks yet. Add a new task!</p>
      )}

      {props.todos.map(todo => (

        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={props.deleteTodo}
          toggleTodo={props.toggleTodo}
        />

      ))}

    </div>
  );
}

export default TodoList;