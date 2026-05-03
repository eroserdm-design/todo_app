import { useState } from "react";
import Todo from "./components/Todo";
import Form from "./components/Form";
import FilterButton from "./components/FilterButton";

const FILTER_MAP = {
  All: () => true,
  Active: (task) => !task.completed,
  Completed: (task) => task.completed,
};

const FILTER_NAMES = Object.keys(FILTER_MAP);

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");

  function addTask(name) {
    const newTask = { id: `todo-${Date.now()}`, name, completed: false };
    setTasks([...tasks, newTask]);
  }

  function toggleTaskCompleted(id) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  function editTask(id, newName) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, name: newName } : task
    ));
  }

  const taskList = tasks
    .filter(FILTER_MAP[filter])
    .map(task => (
      <Todo
        key={task.id}
        id={task.id}
        name={task.name}
        completed={task.completed}
        toggleTaskCompleted={toggleTaskCompleted}
        deleteTask={deleteTask}
        editTask={editTask}
      />
    ));

  const filterList = FILTER_NAMES.map(name => (
    <FilterButton
      key={name}
      name={name}
      isPressed={name === filter}
      setFilter={setFilter}
    />
  ));

  return (
    <div className="todoapp">
      <h1 style={{ textAlign: "center", padding: "30px 20px 20px" }}>
        Приложение "ToDo"
      </h1>

      {/* Форма */}
      <div style={{ textAlign: "center", padding: "0 20px 20px" }}>
        <Form addTask={addTask} />
      </div>

      {/* Фильтры */}
      <div style={{ display: "flex", justifyContent: "center", padding: "10px 20px" }}>
        <div className="btn-group">
          {filterList}
        </div>
      </div>

      {/* Количество задач */}
      <h2 style={{ textAlign: "center", margin: "20px 0 10px" }}>
        {tasks.length} {tasks.length === 1 ? "задача" : "задач"} осталось
      </h2>

      {/* Список задач */}
      <ul className="todo-list" style={{ padding: "0 20px 30px" }}>
        {taskList}
      </ul>
    </div>
  );
}

export default App;