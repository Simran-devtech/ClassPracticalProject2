import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  tasks: JSON.parse(localStorage.getItem("tasks")) || [],
  filter: "All"
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTask: {
      reducer: (state, action) => {
        state.tasks.push(action.payload);
      },
      prepare: (title) => ({
        payload: {
          id: nanoid(),
          title,
          status: "Pending"
        }
      })
    },

    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(task => task.id !== action.payload);
    },

    toggleStatus: (state, action) => {
      const task = state.tasks.find(t => t.id === action.payload);
      if (task) {
        task.status = task.status === "Pending" ? "Done" : "Pending";
      }
    },

    editTask: (state, action) => {
      const { id, newTitle } = action.payload;
      const task = state.tasks.find(t => t.id === id);
      if (task) {
        task.title = newTitle;
      }
    },

    setFilter: (state, action) => {
      state.filter = action.payload;
    },

    clearCompleted: (state) => {
      state.tasks = state.tasks.filter(task => task.status !== "Done");
    }
  }
});

export const {
  addTask,
  deleteTask,
  toggleStatus,
  editTask,
  setFilter,
  clearCompleted
} = todoSlice.actions;

export default todoSlice.reducer;