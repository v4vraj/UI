import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutGrid, BarChart3, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
  };

  return (
    <aside className="w-20 bg-white border-r border-gray-200 flex flex-col items-center py-8 min-h-screen sticky top-0">
      {/* Logo */}
      <div className="mb-8">
        <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
          AP
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-6">
        {/* Dashboard */}
        <Link
          to="/dashboard"
          title="Dashboard"
          className={`p-3 rounded-lg transition-all duration-200 ${
            isActive('/dashboard')
              ? 'bg-teal-100 text-teal-600'
              : 'text-gray-600 hover:text-teal-600 hover:bg-gray-100'
          }`}
        >
          <LayoutGrid size={24} />
        </Link>

        {/* Visualizations */}
        <Link
          to="/visualizations"
          title="Visualizations"
          className={`p-3 rounded-lg transition-all duration-200 ${
            isActive('/visualizations')
              ? 'bg-teal-100 text-teal-600'
              : 'text-gray-600 hover:text-teal-600 hover:bg-gray-100'
          }`}
        >
          <BarChart3 size={24} />
        </Link>

        {/* Settings - Only for LOB Manager */}
        {user?.role === 'LOB Manager' && (
          <Link
            to="/settings"
            title="Settings"
            className={`p-3 rounded-lg transition-all duration-200 ${
              isActive('/settings')
                ? 'bg-teal-100 text-teal-600'
                : 'text-gray-600 hover:text-teal-600 hover:bg-gray-100'
            }`}
          >
            <Settings size={24} />
          </Link>
        )}
      </nav>

      {/* Logout */}
      <button
        onClick={handleLogout}
        title="Logout"
        className="p-3 rounded-lg text-gray-600 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
      >
        <LogOut size={24} />
      </button>
    </aside>
  );
};

export default Sidebar;
