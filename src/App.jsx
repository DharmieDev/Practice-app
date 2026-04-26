import { useState } from "react";
import "./App.css";
import Todo from "./components/Todo";
import Hello from "./components/Hello";

function App() {
  const [count, setCount] = useState(0);
  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  const reset = () => setCount(0);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
      }}
    >
      <span style={{ fontSize: "50px", fontWeight: "bold" }}>{count}</span>
      <div
        style={{
          margin: "10px",
        }}
      >
        <button
          style={{
            backgroundColor: "white",
            color: "black",
            marginRight: "10px",
          }}
          onClick={increment}
        >
          Increase
        </button>
        <button
          style={{ backgroundColor: "white", color: "black" }}
          onClick={decrement}
        >
          Decrease
        </button>
        <button
          style={{
            backgroundColor: "white",
            color: "black",
            marginLeft: "10px",
          }}
          onClick={reset}
        >
          Reset
        </button>
      </div>
      <ToggleButton />
      <ShowHideText />
      <NameInput />
      <Todo />
      <Hello />
    </div>
  );
}

function ToggleButton() {
  // Step 1: Create a state variable to track the button's active state. (isActive, setIsActive). React.useState
  // Step 2: Function to toggle the button's active state
  const [isActive, setIsActive] = useState(false);
  const toggle = () => setIsActive(!isActive);

  return (
    <>
      <button
        className="btn"
        // Step 3: Add a click event handler to toggle the button's active state
        // Step 4: Use the state variable to conditionally render the button's text and the div below it
        onClick={toggle}
      >
        {isActive ? "ON" : "OFF"}
      </button>
      {/*<div>It may get difficult but with time you will always get better. This note is filled with gems - dig dont scratch the surface - find and own them, read it and contribute to it.</div>*/}
      {isActive ? (
        <p>Hello, Welcome to the Practice App!</p>
      ) : (
        <p>Not Logged In</p>
      )}
    </>
  );
}

function ShowHideText() {
  const [showText, setShowText] = useState(false);

  return (
    <div>
      <button onClick={() => setShowText(!showText)}>
        {showText ? "Hide Message" : "Show Message"}
      </button>

      {showText && <p>Hello! Welcome to React 🎉</p>}
    </div>
  );
}

function NameInput() {
  const [name, setName] = useState("");
  const addName = (e) => setName(e.target.value);

  return (
    <div>
      <h2>Your Name is {name}</h2>
      <input type="text" value={name} onChange={addName} /> <br />
      <input type="file" />
    </div>
  );
}

export default App;
