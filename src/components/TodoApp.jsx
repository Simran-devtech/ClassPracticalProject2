import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addTask,
  deleteTask,
  toggleStatus,
  editTask,
  setFilter,
  clearCompleted,
} from "../features/todo/todoSlice";

function TodoApp() {
  const dispatch = useDispatch();
  const { tasks, filter } = useSelector((state) => state.todo);

  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAdd = () => {
    if (title.trim() !== "") {
      dispatch(addTask(title));
      setTitle("");
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Pending") return task.status === "Pending";
    if (filter === "Done") return task.status === "Done";
    return true;
  });

  const pendingCount = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h2>Advanced Redux Todo App</h2>

      {/* Add Task */}
      <input
        type="text"
        value={title}
        placeholder="Enter task"
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>

      {/* Filters */}
      <div style={{ marginTop: "10px" }}>
        <button onClick={() => dispatch(setFilter("All"))}>All</button>
        <button onClick={() => dispatch(setFilter("Pending"))}>
          Pending
        </button>
        <button onClick={() => dispatch(setFilter("Done"))}>
          Done
        </button>
      </div>

      {/* Task Counter */}
      <p>Pending Tasks: {pendingCount}</p>

      {/* Task List */}
      <ul>
        {filteredTasks.map((task) => (
          <li key={task.id} style={{ marginBottom: "8px" }}>
            {editId === task.id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button
                  onClick={() => {
                    dispatch(
                      editTask({ id: task.id, newTitle: editText })
                    );
                    setEditId(null);
                  }}
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <span
                  onClick={() =>
                    dispatch(toggleStatus(task.id))
                  }
                  style={{
                    cursor: "pointer",
                    textDecoration:
                      task.status === "Done"
                        ? "line-through"
                        : "none",
                  }}
                >
                  {task.title} - {task.status}
                </span>

                <button
                  onClick={() =>
                    dispatch(deleteTask(task.id))
                  }
                  style={{ marginLeft: "10px" }}
                >
                  Delete
                </button>

                <button
                  onClick={() => {
                    setEditId(task.id);
                    setEditText(task.title);
                  }}
                  style={{ marginLeft: "5px" }}
                >
                  Edit
                </button>
              </>
            )}
          </li>
        ))}
      </ul>

      {/* Clear Completed */}
      <button onClick={() => dispatch(clearCompleted())}>
        Clear Completed
      </button>
    </div>
  );
}

export default TodoApp;