import { useEffect, useState } from 'react';
import { useTasks } from '../context/TaskContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const TaskForm = ({ onCreated }) => {
  const { createTask, error } = useTasks();
  const { authRequest } = useAuth();
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', assignedTo: '', dueDate: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoadingUsers(true);
      try {
        const res = await authRequest.get('/users');
        setUsers(res.data);
        if (res.data.length > 0) {
          setForm((prev) => ({ ...prev, assignedTo: res.data[0]._id }));
        }
      } catch (err) {
        // ignore for now
      } finally {
        setLoadingUsers(false);
      }
    };
    fetchUsers();
  }, [authRequest]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const success = await createTask(form);
    if (success) {
      setForm({
        title: '',
        description: '',
        assignedTo: users[0]?._id || '',
        dueDate: ''
      });
      onCreated?.();
    }
    setSubmitting(false);
  };

  return (
    <form className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded p-4" onSubmit={handleSubmit}>
      <h3 className="font-semibold mb-3">Create Task</h3>
      <div className="grid gap-3">
        <input
          className="px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-transparent"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <textarea
          className="px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-transparent"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <select
          className="px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-transparent"
          value={form.assignedTo}
          onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
          required
        >
          {loadingUsers && <option>Loading users...</option>}
          {!loadingUsers && users.length === 0 && <option value="">No users available</option>}
          {users.map((u) => (
            <option key={u._id} value={u._id}>
              {u.name} ({u.email})
            </option>
          ))}
        </select>
        <input
          className="px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-transparent"
          type="date"
          value={form.dueDate}
          onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
        />
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button className="px-3 py-2 rounded bg-blue-600 text-white" type="submit" disabled={submitting}>
          {submitting ? 'Saving...' : 'Create'}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;

