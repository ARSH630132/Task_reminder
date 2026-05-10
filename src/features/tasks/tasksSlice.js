import { createSlice, createAsyncThunk, createEntityAdapter } from '@reduxjs/toolkit';

// Entity adapter for normalized state
const tasksAdapter = createEntityAdapter({
  // Sort by date created by default (descending)
  sortComparer: (a, b) => b.createdAt.localeCompare(a.createdAt),
});

const initialState = tasksAdapter.getInitialState({
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  filter: 'All', // 'All' | 'Completed' | 'Pending'
  searchQuery: '',
  sortBy: 'date', // 'date' | 'priority'
});

// Mock API fetching
export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));
  
  // Try to load from localStorage first for persistence
  const savedTasks = localStorage.getItem('tasks_data');
  if (savedTasks) {
    return JSON.parse(savedTasks);
  }

  // Initial mock data if empty
  return [
    { id: '1', title: 'Setup Project', description: 'Initialize Vite and RTK', completed: true, priority: 'High', createdAt: new Date(Date.now() - 86400000).toISOString() },
    { id: '2', title: 'Implement Slices', description: 'Create tasks and UI slices', completed: false, priority: 'Medium', createdAt: new Date().toISOString() },
    { id: '3', title: 'Build UI', description: 'Develop React components', completed: false, priority: 'Low', createdAt: new Date().toISOString() },
  ];
});

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    taskAdded: (state, action) => {
      tasksAdapter.addOne(state, action.payload);
    },
    taskUpdated: (state, action) => {
      tasksAdapter.updateOne(state, {
        id: action.payload.id,
        changes: action.payload.changes,
      });
    },
    taskDeleted: (state, action) => {
      tasksAdapter.removeOne(state, action.payload);
    },
    taskToggled: (state, action) => {
      const task = state.entities[action.payload];
      if (task) {
        task.completed = !task.completed;
      }
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = 'succeeded';
        tasksAdapter.setAll(state, action.payload);
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { 
  taskAdded, 
  taskUpdated, 
  taskDeleted, 
  taskToggled, 
  setFilter, 
  setSearchQuery, 
  setSortBy 
} = tasksSlice.actions;

export default tasksSlice.reducer;

// Selectors
export const {
  selectAll: selectAllTasks,
  selectById: selectTaskById,
} = tasksAdapter.getSelectors((state) => state.tasks);

export const selectFilteredTasks = (state) => {
  const allTasks = selectAllTasks(state);
  const { filter, searchQuery, sortBy } = state.tasks;

  let filtered = allTasks.filter((task) => {
    const matchesFilter = 
      filter === 'All' ? true :
      filter === 'Completed' ? task.completed :
      !task.completed;
    
    const matchesSearch = 
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  if (sortBy === 'priority') {
    const priorityMap = { High: 3, Medium: 2, Low: 1 };
    filtered.sort((a, b) => priorityMap[b.priority] - priorityMap[a.priority]);
  } else {
    filtered.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  return filtered;
};
