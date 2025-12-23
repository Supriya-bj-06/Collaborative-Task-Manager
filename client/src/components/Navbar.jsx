import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white/80 dark:bg-gray-800/80 backdrop-blur border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="font-semibold">Task Manager</span>
          {user && (
            <>
              <Link
                className={`text-sm ${location.pathname === '/dashboard' ? 'font-semibold' : ''}`}
                to="/dashboard"
              >
                Dashboard
              </Link>
              <Link
                className={`text-sm ${location.pathname === '/tasks' ? 'font-semibold' : ''}`}
                to="/tasks"
              >
                Tasks
              </Link>
            </>
          )}
        </div>
        <div className="flex items-center gap-3">
          <button
            className="px-2 py-1 rounded border border-gray-300 dark:border-gray-600 text-sm"
            onClick={toggle}
            type="button"
          >
            {dark ? 'Light' : 'Dark'}
          </button>
          {user ? (
            <>
              <span className="text-sm text-gray-600 dark:text-gray-300">
                {user.name} ({user.role})
              </span>
              <button
                className="text-sm px-3 py-1 rounded bg-red-500 text-white"
                onClick={handleLogout}
                type="button"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="flex gap-2 text-sm">
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

