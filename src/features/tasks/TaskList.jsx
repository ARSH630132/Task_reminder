import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTasks, selectFilteredTasks, setFilter, setSortBy } from './tasksSlice';
import TaskItem from './TaskItem';
import TaskForm from './TaskForm';
import Button from '../../components/Button';
import { Plus, Filter, Loader2, AlertCircle } from 'lucide-react';

const TaskList = () => {
  const dispatch = useDispatch();
  const tasks = useSelector(selectFilteredTasks);
  const { status, error, filter, sortBy } = useSelector((state) => state.tasks);
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchTasks());
    }
  }, [status, dispatch]);

  const handleEdit = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  if (status === 'loading') {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-500">
        <Loader2 className="w-10 h-10 animate-spin mb-4 text-blue-500" />
        <p>Loading your tasks...</p>
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/20 rounded-xl p-8 text-center">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-red-800 dark:text-red-400">Failed to load tasks</h3>
        <p className="text-red-600 dark:text-red-500 mt-1">{error}</p>
        <Button 
          variant="primary" 
          className="mt-4" 
          onClick={() => dispatch(fetchTasks())}
        >
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
          {['All', 'Pending', 'Completed'].map((f) => (
            <button
              key={f}
              onClick={() => dispatch(setFilter(f))}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                filter === f
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <select
            value={sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value))}
            className="bg-white dark:bg-gray-800 border-none rounded-lg px-3 py-1.5 text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
          >
            <option value="date">Newest First</option>
            <option value="priority">High Priority</option>
          </select>
          <Button 
            className="gap-2"
            onClick={() => setIsFormOpen(true)}
          >
            <Plus className="w-4 h-4" />
            New Task
          </Button>
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center border-2 border-dashed border-gray-100 dark:border-gray-700">
          <p className="text-gray-500 dark:text-gray-400">No tasks found. Try changing filters or add a new one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} onEdit={handleEdit} />
          ))}
        </div>
      )}

      {isFormOpen && (
        <TaskForm 
          editingTask={editingTask} 
          onClose={closeForm} 
        />
      )}
    </div>
  );
};

export default TaskList;
