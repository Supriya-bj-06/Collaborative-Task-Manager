import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTasks } from '../context/TaskContext.jsx';
import TaskForm from '../components/TaskForm.jsx';
import TaskCard from '../components/TaskCard.jsx';

const columns = [
  { key: 'pending', title: 'Pending' },
  { key: 'in_progress', title: 'In Progress' },
  { key: 'completed', title: 'Completed' }
];

const Tasks = () => {
  const { user } = useAuth();
  const { tasks, fetchTasks, updateTask, deleteTask, pagination, loading } = useTasks();

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleDrop = (e, status) => {
    const id = e.dataTransfer.getData('taskId');
    if (id) updateTask(id, { status });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-6 flex-col md:flex-row">
        <div className="flex-1">
          <h2 className="text-2xl font-semibold mb-2">Tasks</h2>
          <p className="text-gray-600 dark:text-gray-300">
            Drag cards between columns to update status.
          </p>
        </div>
        {user?.role === 'manager' && <div className="w-full md:w-80"><TaskForm onCreated={fetchTasks} /></div>}
      </div>

      {loading && <p>Loading...</p>}

      <div className="grid md:grid-cols-3 gap-4">
        {columns.map((col) => (
          <div
            key={col.key}
            className="bg-gray-50 dark:bg-gray-800/50 border border-dashed border-gray-300 dark:border-gray-700 rounded p-3 min-h-[200px]"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => handleDrop(e, col.key)}
          >
            <h3 className="font-semibold mb-2">{col.title}</h3>
            <div className="space-y-3">
              {tasks
                .filter((t) => t.status === col.key)
                .map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onUpdateStatus={(id, status) => updateTask(id, { status })}
                    onDelete={user?.role === 'manager' ? deleteTask : undefined}
                    draggable
                  />
                ))}
            </div>
          </div>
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

export default Tasks;

