import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTasks } from '../context/TaskContext.jsx';
import TaskCard from '../components/TaskCard.jsx';

const Dashboard = () => {
  const { user } = useAuth();
  const { tasks, fetchTasks, pagination, updateTask, loading } = useTasks();

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleStatus = (id, status) => updateTask(id, { status });

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold">Dashboard</h2>
        <p className="text-gray-600 dark:text-gray-300">
          Welcome, {user?.name}. Here are your tasks{user?.role === 'manager' ? ' created by you' : ''}.
        </p>
      </div>
      {loading && <p>Loading...</p>}
      {!loading && tasks.length === 0 && <p>No tasks yet.</p>}
      <div className="grid gap-3">
        {tasks.map((task) => (
          <TaskCard key={task._id} task={task} onUpdateStatus={handleStatus} draggable />
        ))}
      </div>
      <div className="flex gap-2 items-center">
        <button
          className="px-3 py-1 rounded border border-gray-300 dark:border-gray-600"
          onClick={() => fetchTasks(Math.max(1, pagination.page - 1))}
          disabled={pagination.page <= 1}
          type="button"
        >
          Prev
        </button>
        <span className="text-sm">
          Page {pagination.page} / {pagination.pages || 1}
        </span>
        <button
          className="px-3 py-1 rounded border border-gray-300 dark:border-gray-600"
          onClick={() => fetchTasks(pagination.page + 1)}
          disabled={pagination.page >= pagination.pages}
          type="button"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Dashboard;

