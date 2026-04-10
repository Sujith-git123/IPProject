import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Hash } from 'lucide-react';
import { StudentResponse } from '../types/api';

const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const [student, setStudent] = useState<StudentResponse | null>(null);

  useEffect(() => {
    const storedStudent = localStorage.getItem('student');
    if (!storedStudent) {
      navigate('/login');
      return;
    }

    let studentData: StudentResponse = JSON.parse(storedStudent);
    // Safety unwrap
    if ((studentData as any).student && (studentData as any).message) {
      studentData = (studentData as any).student;
    }
    
    setStudent(studentData);
  }, [navigate]);

  if (!student) return null;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8 animate-fade-in-up">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Student Profile</h1>
          <p className="mt-2 text-slate-600">Manage your platform identity and view your active metrics.</p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden relative">
          <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-700"></div>
          
          <div className="px-8 pb-8 relative">
            <div className="-mt-16 mb-6 flex justify-center">
              <div className="w-32 h-32 bg-white rounded-full p-2 shadow-md">
                <div className="w-full h-full bg-slate-100 rounded-full flex items-center justify-center text-4xl text-slate-400">
                  <User size={48} />
                </div>
              </div>
            </div>
            
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-slate-900">{student.name}</h2>
              <span className="inline-flex items-center gap-1 mt-1 px-3 py-1 bg-green-50 text-green-700 text-sm font-medium rounded-full">
                <span className="w-2 h-2 rounded-full bg-green-500"></span> Active Student
              </span>
            </div>

            <div className="space-y-6">
              <div className="flex items-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm mr-4">
                  <Mail />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">Email Address</p>
                  <p className="text-slate-900 font-semibold">{student.email}</p>
                </div>
              </div>

              <div className="flex items-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm mr-4">
                  <Hash />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">University Roll Number</p>
                  <p className="text-slate-900 font-semibold">{student.rollNumber}</p>
                </div>
              </div>
              
            </div>
            
            <div className="mt-8 border-t border-slate-100 pt-8 flex justify-center">
              <button 
                onClick={() => {
                  localStorage.removeItem('student');
                  navigate('/login');
                }}
                className="px-6 py-2.5 bg-red-50 text-red-600 font-medium rounded-lg hover:bg-red-100 transition-colors focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              >
                Sign Out / Disconnect
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
