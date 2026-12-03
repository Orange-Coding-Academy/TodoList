function TodoItem(props) {

  return (
    <div className="todo-item">

      <input
        type="checkbox"
        checked={props.todo.completed}
        onChange={() => props.toggleTodo(props.todo.id)}
      />

      <span
        style={{
          textDecoration: props.todo.completed
            ? "line-through"
            : "none"
        }}
      >
        {props.todo.text}
      </span>

      <button
        className="delete-btn"
        onClick={() => props.deleteTodo(props.todo.id)}
      >
        Delete
      </button>

    </div>
  );
}

export default TodoItem;