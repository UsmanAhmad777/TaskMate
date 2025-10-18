import React, { use, useEffect, useState } from "react";
import Header from "./Components/Header";
import AddTask from "./Components/AddTask";
import ShowTask from "./Components/ShowTask";
import "./App.css";

function App() {
  const [taskList, setTaskList] = useState(
    JSON.parse(localStorage.getItem("taskList")) || []
  );
  const [editTask, setEditTask] = useState({});

  useEffect(() => {
    localStorage.setItem("taskList", JSON.stringify(taskList));
  }, [taskList]);

  return (
    <div className="App">
      <Header />
      <AddTask
        taskList={taskList}
        setTaskList={setTaskList}
        editTask={editTask}
        setEditTask={setEditTask}
      />
      <ShowTask
        taskList={taskList}
        setTaskList={setTaskList}
        editTask={editTask}
        setEditTask={setEditTask}
      />
    </div>
  );
}

export default App;
