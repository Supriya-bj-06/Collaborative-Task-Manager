import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Login = () => {
  const { login, error, loading } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login(form);
    if (success) {
      const redirect = location.state?.from?.pathname || '/dashboard';
      navigate(redirect);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded p-6 mt-10">
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      <form className="grid gap-3" onSubmit={handleSubmit}>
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
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button className="px-3 py-2 rounded bg-blue-600 text-white" type="submit" disabled={loading}>
          {loading ? 'Signing in...' : 'Login'}
        </button>
      </form>
      <p className="text-sm text-gray-600 dark:text-gray-300 mt-3">
        No account? <Link to="/signup" className="text-blue-500">Sign up</Link>
      </p>
    </div>
  );
};

export default Login;

