import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { GraduationCap, LogIn, UserPlus, Calendar, LogOut } from 'lucide-react';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const student = localStorage.getItem('student');
  
  const handleLogout = () => {
    localStorage.removeItem('student');
    navigate('/login');
  };

  return (
    <nav className="bg-gradient-to-r from-primary-900 to-primary-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <GraduationCap className="h-8 w-8 text-primary-300" />
            <span className="font-bold text-xl tracking-tight">StudentPortal</span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {!student ? (
                <>
                  <NavLink 
                    to="/login" 
                    className={({ isActive }) => 
                      `px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                        isActive ? 'bg-primary-600 text-white shadow-inner' : 'text-primary-100 hover:bg-primary-600 hover:text-white'
                      }`
                    }
                  >
                    <LogIn size={18} /> Login
                  </NavLink>
                  <NavLink 
                    to="/register" 
                    className={({ isActive }) => 
                      `px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                        isActive ? 'bg-primary-600 text-white shadow-inner' : 'text-primary-100 hover:bg-primary-600 hover:text-white'
                      }`
                    }
                  >
                    <UserPlus size={18} /> Register
                  </NavLink>
                </>
              ) : (
                <>
                  <NavLink 
                    to="/events" 
                    className={({ isActive }) => 
                      `px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                        isActive ? 'bg-primary-600 text-white shadow-inner' : 'text-primary-100 hover:bg-primary-600 hover:text-white'
                      }`
                    }
                  >
                    <Calendar size={18} /> My Events
                  </NavLink>
                  <button
                    onClick={handleLogout}
                    className="px-3 py-2 rounded-md text-sm font-medium text-red-100 hover:bg-red-600/30 hover:text-white transition-colors flex items-center gap-2"
                  >
                    <LogOut size={18} /> Logout
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
