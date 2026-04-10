import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Search, RefreshCw, Filter, AlertCircle, Plus, X } from 'lucide-react';
import { getStudentEventsByRollNumber, createEventRegistration } from '../services/api';
import { EventResponse, StudentResponse } from '../types/api';
import EventCard from '../components/EventCard';
import { LoadingSpinner, ErrorMessage } from '../components/StatusComponents';

const EventsPage: React.FC = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState<EventResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [student, setStudent] = useState<StudentResponse | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [newEvent, setNewEvent] = useState({
    eventName: '',
    eventLocation: '',
    eventDate: '',
    eventDescription: '',
    eventCategory: 'General',
    capacity: 100,
    seatsRemaining: 100
  });

  const fetchEvents = async () => {
    const storedStudent = localStorage.getItem('student');
    if (!storedStudent) {
      navigate('/login');
      return;
    }

    let studentData: StudentResponse = JSON.parse(storedStudent);
    if ((studentData as any).student && (studentData as any).message) {
      studentData = (studentData as any).student;
      localStorage.setItem('student', JSON.stringify(studentData));
    }
    
    if (!studentData || !studentData.name) {
      localStorage.removeItem('student');
      navigate('/login');
      return;
    }
    
    setStudent(studentData);
    setLoading(true);
    setError(null);

    try {
      const data = await getStudentEventsByRollNumber(studentData.rollNumber);
      setEvents(data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch event details. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!student) return;
    
    setSubmitting(true);
    try {
      const createdEvent = await createEventRegistration({
        ...newEvent,
        studentName: student.name,
        studentRollNumber: student.rollNumber
      });
      // Add the new event to the list immediately
      setEvents([createdEvent, ...events]);
      setShowModal(false);
      
      // Reset form
      setNewEvent({
        eventName: '',
        eventLocation: '',
        eventDate: '',
        eventDescription: '',
        eventCategory: 'General',
        capacity: 100,
        seatsRemaining: 100
      });
    } catch (err: any) {
      alert("Failed to register for event: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const filteredEvents = events.filter(event => 
    event.eventName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.eventLocation?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
                <Calendar className="h-8 w-8 text-primary-600" />
                My Registered Events
              </h1>
              <p className="mt-2 text-gray-600">
                Hi, <span className="font-bold text-primary-700">{student?.name}</span>! Here are your upcoming academic and extracurricular events.
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setShowModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-sm font-medium"
              >
                <Plus size={20} />
                Register for Event
              </button>
              <button 
                onClick={fetchEvents}
                className="p-2 bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors shadow-sm"
                title="Refresh Events"
              >
                <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
              </button>
            </div>
          </div>
        </div>

        {/* Filter & Search Section */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <Search size={18} />
            </div>
            <input
              type="text"
              placeholder="Search by event name or location..."
              className="pl-10 w-full py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm transition-all outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors shrink-0">
            <Filter size={18} /> Filter Status
          </button>
        </div>

        {/* Content Area */}
        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <LoadingSpinner />
          </div>
        ) : error ? (
          <div className="max-w-2xl mx-auto">
            <ErrorMessage message={error} />
            <div className="text-center mt-4">
              <button 
                onClick={fetchEvents}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-md"
              >
                Try Again
              </button>
            </div>
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-16 text-center">
            <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-gray-50 mb-6">
              <AlertCircle className="h-10 w-10 text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">No events found</h3>
            <p className="mt-2 text-gray-500 max-w-sm mx-auto">
              {searchTerm ? "No events matching your search criteria." : "You haven't registered for any events yet. Click 'Register for Event' to join one!"}
            </p>
            {!searchTerm && (
              <button 
                onClick={() => setShowModal(true)}
                className="mt-6 px-6 py-2.5 bg-primary-600 text-white font-bold rounded-lg hover:bg-primary-700 transition-all shadow-md active:scale-95"
              >
                Browse & Register
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
            {filteredEvents.map((event, index) => (
              <EventCard key={event.id || index} event={event} />
            ))}
          </div>
        )}
      </div>

      {/* Register New Event Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-slide-up">
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-800">Register for Event</h2>
              <button 
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded-md hover:bg-red-50"
              >
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleCreateEvent} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event Name</label>
                <input 
                  required
                  type="text" 
                  value={newEvent.eventName}
                  onChange={e => setNewEvent({...newEvent, eventName: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                  placeholder="e.g. National Hackathon"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                  <input 
                    required
                    type="date" 
                    value={newEvent.eventDate}
                    onChange={e => setNewEvent({...newEvent, eventDate: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location / Venue</label>
                  <input 
                    required
                    type="text" 
                    value={newEvent.eventLocation}
                    onChange={e => setNewEvent({...newEvent, eventLocation: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                    placeholder="e.g. Main Auditorium"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Short Description</label>
                <textarea 
                  required
                  rows={3}
                  value={newEvent.eventDescription}
                  onChange={e => setNewEvent({...newEvent, eventDescription: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none resize-none"
                  placeholder="Tell us what this event is about..."
                />
              </div>
              
              <div className="pt-4 border-t border-gray-100 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={submitting}
                  className={`px-5 py-2 text-white font-medium rounded-lg transition-all shadow-sm flex items-center gap-2
                    ${submitting ? 'bg-primary-400 cursor-not-allowed' : 'bg-primary-600 hover:bg-primary-700 hover:shadow-md active:scale-95'}`}
                >
                  {submitting ? 'Registering...' : 'Confirm Registration'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventsPage;
