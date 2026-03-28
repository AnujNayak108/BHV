import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { LogOut, Upload as UploadIcon, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="text-xl font-semibold tracking-tight text-gray-900">
                BHV
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            {user ? (
              <>
                <Link to="/upload" className="text-gray-500 hover:text-gray-900 flex items-center transition-colors">
                  <UploadIcon className="w-5 h-5 mr-1" />
                  <span className="text-sm font-medium">Upload</span>
                </Link>
                <div className="flex items-center text-sm font-medium text-gray-500">
                  <User className="w-5 h-5 mr-1" />
                  {user.is_admin ? 'Admin' : 'User'}
                </div>
                <button
                  onClick={handleLogout}
                  className="text-gray-500 hover:text-red-600 flex items-center transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="text-sm font-medium bg-brand-accent text-white px-4 py-2 rounded hover:bg-black transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
