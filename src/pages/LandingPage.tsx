import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Navbar Minimal */}
      <nav className="flex justify-between items-center p-6 lg:px-12 bg-white shadow-sm">
        <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          StudentPortal
        </div>
        <div className="flex gap-4">
          <Link to="/login" className="px-5 py-2.5 text-slate-600 font-medium hover:text-blue-600 transition-colors">
            Sign In
          </Link>
          <Link to="/register" className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-full hover:bg-blue-700 transition-all shadow-md hover:shadow-lg">
            Create Account
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-white to-blue-50/50 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="z-10 max-w-4xl space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 font-medium text-sm border border-blue-100 mb-4 animate-fade-in-up">
            <span className="flex h-2 w-2 rounded-full bg-blue-500"></span>
            Academic Event Management System
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Discover and join <br className="hidden sm:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">campus events</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-xl text-slate-600 leading-relaxed font-normal">
            Your centralized academic dashboard for browsing technical workshops, cultural fests, sports tournaments, and registering for events in one click.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Link to="/register" className="px-8 py-4 bg-slate-900 text-white text-lg font-medium rounded-full hover:bg-black transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
              Start Exploring Today
            </Link>
            <Link to="/login" className="px-8 py-4 bg-white text-slate-700 text-lg font-medium rounded-full border shadow-sm hover:shadow-md hover:bg-slate-50 transition-all">
              Login to Dashboard
            </Link>
          </div>
        </div>

        {/* Feature Cards Showcase */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full z-10">
          <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-sm border border-slate-100 text-left hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-2xl mb-6">🗓️</div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Browse Events</h3>
            <p className="text-slate-600">Quickly find technical, cultural, and sports events happening around the campus.</p>
          </div>
          <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-sm border border-slate-100 text-left hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center text-2xl mb-6">⚡</div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Instant Registration</h3>
            <p className="text-slate-600">Secure your spot at any event with a single click. No more filling out repetitive forms.</p>
          </div>
          <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-sm border border-slate-100 text-left hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center text-2xl mb-6">📊</div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Track Participation</h3>
            <p className="text-slate-600">View your personalized dashboard to track upcoming events and manage registrations.</p>
          </div>
        </div>
      </main>
      
      <footer className="footer bg-white border-t border-slate-200 py-8 text-center text-slate-500">
        <p>© 2026 Student Event Portal. Advanced Web Development practical submission.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
