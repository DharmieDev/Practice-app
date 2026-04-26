import { useState } from "react";

export default function Todo() {
  const [todos, setTodos] = useState([]);
  const [tasks, setTasks] = useState("");
  const addTodo = () => {
    setTodos([...todos, tasks]);
    setTasks("");
  };
  const addTask = (e) => {
    setTasks(e.target.value);
  };
  const removeTodo = (idx) => {
    setTodos(todos.filter((_, i) => i !== idx));
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "10px",
      }}
    >
      <input
        value={tasks}
        onChange={addTask}
        style={{
          padding: "10px 40px",
          margin: "10px",
          borderRadius: "10px",
          border: "none",
        }}
      />
      <button
        onClick={addTodo}
        style={{
          color: "black",
          backgroundColor: "white",
          maxWidth: "50%",
        }}
      >
        Add Task
      </button>
      <ul
        style={{
          listStyleType: "none",
          display: "flex",
          flexDirection: "column",
          gap: "5px",
          justifyContent: "space-between"
        }}
      >
        {todos.map((todo, idx) => (
          <li
            key={idx}
            style={{
              fontSize: "24px",
              fontWeight: "bold",
              display: "flex",
              gap: "100px",
            }}
          >
            {todo}
            <button
              onClick={() => removeTodo(idx)}
              style={{
                fontSize: "12px",
                color: "white",
                backgroundColor: "red",
                padding: "0 2px",
                borderRadius: "10px",
              }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
