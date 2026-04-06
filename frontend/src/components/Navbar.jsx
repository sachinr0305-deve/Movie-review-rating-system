import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Film, LogOut, User as UserIcon, Settings } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="glass-effect sticky top-0 z-50 py-4 px-6 md:px-12">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500 hover:opacity-80 transition-opacity">
          <Film className="text-indigo-400" />
          <span>Cinemax</span>
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/" className="text-gray-300 hover:text-white transition-colors font-medium">Home</Link>
          
          {user ? (
            <div className="flex items-center gap-4">
              {user.isAdmin && (
                <Link to="/admin" className="flex items-center gap-1 text-purple-400 hover:text-purple-300 transition-colors font-medium text-sm">
                  <Settings size={18} />
                  <span>Admin</span>
                </Link>
              )}
              <div className="flex items-center gap-2 bg-gray-800/80 px-4 py-2 rounded-full border border-gray-700">
                <UserIcon size={18} className="text-indigo-400" />
                <span className="font-semibold text-sm">{user.username || 'User'}</span>
              </div>
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 px-4 py-2 rounded-full transition-all text-sm font-medium"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-gray-300 hover:text-white transition-colors font-medium">Login</Link>
              <Link to="/register" className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-full shadow-lg shadow-indigo-500/30 transition-all font-medium">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
