import React from "react";
import Todo from "./components/Todo";
import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="card">
        <h1>✨ My Todo List</h1>
        <Todo />
      </div>
    </div>
  );
}

export default App;
