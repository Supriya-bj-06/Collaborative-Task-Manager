import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Signup = () => {
  const { signup, error, loading } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await signup(form);
    if (success) navigate('/dashboard');
  };

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded p-6 mt-10">
      <h2 className="text-xl font-semibold mb-4">Sign Up</h2>
      <form className="grid gap-3" onSubmit={handleSubmit}>
        <input
          className="px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-transparent"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          className="px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-transparent"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          className="px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-transparent"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <select
          className="px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-transparent"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="user">User</option>
          <option value="manager">Manager</option>
        </select>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button className="px-3 py-2 rounded bg-blue-600 text-white" type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Account'}
        </button>
      </form>
      <p className="text-sm text-gray-600 dark:text-gray-300 mt-3">
        Have an account? <Link to="/login" className="text-blue-500">Login</Link>
      </p>
    </div>
  );
};

export default Signup;

