import React from 'react';
import { useDispatch } from 'react-redux';
import { Trash2, CheckCircle, Circle, Edit3 } from 'lucide-react';
import { taskDeleted, taskToggled } from './tasksSlice';
import Button from '../../components/Button';
import { cn } from '../../components/Button';

const TaskItem = ({ task, onEdit }) => {
  const dispatch = useDispatch();

  const priorityColors = {
    High: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    Medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    Low: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col gap-4 transition-all hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <button 
            onClick={() => dispatch(taskToggled(task.id))}
            className="mt-1 text-gray-400 hover:text-blue-500 transition-colors"
          >
            {task.completed ? (
              <CheckCircle className="w-5 h-5 text-green-500" />
            ) : (
              <Circle className="w-5 h-5" />
            )}
          </button>
          <div>
            <h3 className={cn(
              "font-semibold text-lg leading-tight",
              task.completed && "line-through text-gray-400 dark:text-gray-500"
            )}>
              {task.title}
            </h3>
            <p className={cn(
              "text-gray-600 dark:text-gray-400 mt-1 text-sm line-clamp-2",
              task.completed && "text-gray-400"
            )}>
              {task.description}
            </p>
          </div>
        </div>
        <span className={cn(
          "px-2.5 py-0.5 rounded-full text-xs font-medium",
          priorityColors[task.priority]
        )}>
          {task.priority}
        </span>
      </div>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50 dark:border-gray-700">
        <span className="text-xs text-gray-400">
          {new Date(task.createdAt).toLocaleDateString()}
        </span>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => onEdit(task)}
            className="h-8 w-8 p-0"
          >
            <Edit3 className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => dispatch(taskDeleted(task.id))}
            className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
