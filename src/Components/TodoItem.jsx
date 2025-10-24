import React from "react";
//Method 1: Passing the setTodos (state variable) from parent(todoslogic) to the (TodoItem) Child Component
//intermediate parent(todolist) just receives the todos settodos and pass to todoitem 
function TodoItem({ todo, setTodos }) {
  const handleChange = (id) => {
    setTodos((prevState) =>
      prevState.map((todo) => {
        if (todo.id === id) {
          return {
            ...todo,
            completed: !todo.completed,
          };
        }
        return todo;
      })
    );
  };
  return (
    <>
      <li>
        <input
          type="checkbox"
          onChange={() => {
            handleChange(todo.id);
          }}
          checked={todo.completed}
        />
        {todo.title}
      </li>
    </>
  );
}

export default TodoItem;
