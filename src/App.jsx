import React from 'react';
import Layout from './components/Layout';
import TaskList from './features/tasks/TaskList';
import TaskAnalytics from './features/tasks/TaskAnalytics';

function App() {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
          <p className="text-gray-500 dark:text-gray-400">Manage your tasks and track your productivity.</p>
        </header>

        <TaskAnalytics />
        
        <div className="mt-10">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Your Tasks</h3>
          </div>
          <TaskList />
        </div>
      </div>
    </Layout>
  );
}

export default App;
