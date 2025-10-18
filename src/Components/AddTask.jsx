import React from "react";

function AddTask({ taskList, setTaskList, editTask, setEditTask }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!event.target.task.value.trim()) return;
    let BtnName = "";
    if (editTask.id) {
      const date = new Date();
      const updatedtasklist = taskList.map((todo) =>
        todo.id === editTask.id
          ? {
              id: editTask.id,
              name: event.target.task.value,
              time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`,
            }
          : todo
      );
      setTaskList(updatedtasklist);
      setEditTask({});
    } else {
      const date = new Date();
      const newTask = {
        id: date.getTime(),
        name: event.target.task.value,
        time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`,
      };
      setTaskList([...taskList, newTask]);
      setEditTask({});
    }
    event.target.reset();
  };
  return (
    <section className="addTask">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="task"
          value={editTask.name || ""}
          placeholder="add task"
          autoComplete="Off"
          onChange={(e) => setEditTask({ ...editTask, name: e.target.value })}
        />
        <button type="submit" title="add">
          {editTask.id ? "Update" : "Add"}
        </button>
      </form>
    </section>
  );
}

export default AddTask;
