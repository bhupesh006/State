import React from "react";
import "./App.css";

import Login from "./components/Login";
import ThemeToggle from "./components/ThemeToggle";
import Counter from "./components/Counter";

function App() {
  return (
    <div className="App">
      <ThemeToggle />
      <hr />
      <Login />
      <hr />
      <Counter />
    </div>
  );
}

export default App;
