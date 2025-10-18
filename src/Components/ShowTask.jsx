import React from "react";

function ShowTask({ taskList, setTaskList, editTask, setEditTask }) {
  const handleDell = (id) => {
    const updatedTaskList = taskList.filter((task) => task.id !== id);
    setTaskList(updatedTaskList);
  };
  const handleEdit = (id) => {
    const selectedTask = taskList.find((todo) => todo.id === id);
    setEditTask(selectedTask);
  };
  return (
    <section className="showTask container">
      <div className="head">
        <div>
          <span className="title">Todo</span>
          <span className="count">{taskList.length}</span>
        </div>
        <button
          className="clearAll"
          onClick={() => {
            setTaskList([]);
          }}
        >
          {" "}
          clear All
        </button>
      </div>
      <ul>
        {taskList.map((task) => (
          <li key={task.id}>
            <p>
              <span className="name">{task.name}</span>
              <span className="time">{task.time}</span>
            </p>
            <i
              onClick={() => handleEdit(task.id)}
              className="bi bi-pencil-square"
            ></i>
            <i onClick={() => handleDell(task.id)} className="bi bi-trash"></i>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ShowTask;
