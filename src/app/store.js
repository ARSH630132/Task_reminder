import { configureStore } from '@reduxjs/toolkit';
import tasksReducer, { selectAllTasks } from '../features/tasks/tasksSlice';
import uiReducer from '../features/ui/uiSlice';

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    ui: uiReducer,
  },
});

// Persistence Middleware - Subscribe to changes and save tasks to localStorage
store.subscribe(() => {
  const state = store.getState();
  const allTasks = selectAllTasks(state);
  localStorage.setItem('tasks_data', JSON.stringify(allTasks));
});

export default store;
