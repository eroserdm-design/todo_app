import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const DATA = [
  { id: "todo-0", name: "Съесть пиццу", completed: true },
  { id: "todo-1", name: "Выучить React", completed: false },
  { id: "todo-2", name: "Погулять с собакой", completed: false },
];

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App tasks={DATA} />
  </React.StrictMode>
);