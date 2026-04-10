import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [student, setStudent] = useState<any>(null);
  const [eventsCount, setEventsCount] = useState(0);
  
  useEffect(() => {
    const studentData = localStorage.getItem('student');
    if (!studentData) {
      navigate('/login');
      return;
    }
    let parsedData = JSON.parse(studentData);
    
    // Mitigate older localized data wrapper bug
    if (parsedData.student && parsedData.message) {
      parsedData = parsedData.student;
      localStorage.setItem('student', JSON.stringify(parsedData));
    }
    
    if (!parsedData || !parsedData.name) {
      localStorage.removeItem('student');
      navigate('/login');
      return;
    }
    
    setStudent(parsedData);
    
    // Fetch total events available to show in stats
    fetch('http://localhost:8082/events')
      .then(res => res.json())
      .then(data => {
        if(Array.isArray(data)) setEventsCount(data.length);
      })
      .catch(console.error);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('student');
    navigate('/');
  };

  if (!student) return null;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <nav className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">EventPortal</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-slate-600 text-sm hidden sm:inline-block">Logged in as <span className="font-semibold text-slate-800">{student.name}</span></span>
              <button onClick={handleLogout} className="text-sm font-medium text-red-600 hover:text-red-800 px-3 py-2 rounded-md hover:bg-red-50 transition-colors">Logout</button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome back, {student.name.split(' ')[0]}! 👋</h1>
          <p className="text-slate-600">Here's what's happening around the campus today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-500 font-medium">Platform Events</h3>
              <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xl">📅</div>
            </div>
            <span className="text-4xl font-bold text-slate-900">{eventsCount || '...'}</span>
            <span className="text-sm text-green-600 font-medium mt-2">↑ Active & Upcoming</span>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-500 font-medium">My Registrations</h3>
              <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xl">✅</div>
            </div>
            <span className="text-4xl font-bold text-slate-900">0</span>
            <span className="text-sm text-slate-500 font-medium mt-2">Manage in participation service</span>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-md border border-indigo-500 p-6 flex flex-col text-white relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-white opacity-10 rounded-full blur-xl"></div>
            <h3 className="text-blue-100 font-medium mb-1">Student Profile</h3>
            <span className="text-2xl font-bold mb-1 truncate">{student.name}</span>
            <span className="text-blue-200 text-sm mb-4">{student.rollNumber} • {student.email}</span>
            <div className="mt-auto flex gap-2">
                <Link to="/events" className="inline-flex w-full justify-center px-4 py-2 bg-white text-indigo-600 font-medium rounded-lg hover:bg-slate-50 transition-colors shadow-sm text-sm">
                  Catalog
                </Link>
                <Link to="/profile" className="inline-flex w-full justify-center px-4 py-2 bg-indigo-800 text-white border border-indigo-500 font-medium rounded-lg hover:bg-indigo-900 transition-colors shadow-sm text-sm">
                  Profile
                </Link>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <h2 className="text-xl font-bold text-slate-900 mb-4 mt-12">Quick Navigation</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link to="/events" className="group bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:border-blue-500 hover:shadow-md transition-all flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-100 group-hover:bg-blue-100 group-hover:text-blue-600 rounded-lg flex items-center justify-center text-2xl transition-colors">🔎</div>
            <div>
              <h4 className="font-semibold text-slate-800">Find Events</h4>
              <p className="text-xs text-slate-500">Search and Filter Catalog</p>
            </div>
          </Link>
          
          <button className="group bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:border-indigo-500 hover:shadow-md transition-all flex items-center gap-4 text-left cursor-pointer opacity-70">
            <div className="w-12 h-12 bg-slate-100 group-hover:bg-indigo-100 group-hover:text-indigo-600 rounded-lg flex items-center justify-center text-2xl transition-colors">🎟️</div>
            <div>
              <h4 className="font-semibold text-slate-800">My Tickets</h4>
              <p className="text-xs text-slate-500">View Active Registrations</p>
            </div>
          </button>
        </div>

      </main>
    </div>
  );
};

export default DashboardPage;
