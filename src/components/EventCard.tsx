import React from 'react';
import { MapPin, Calendar, User, Tag, Clock } from 'lucide-react';
import { EventResponse } from '../types/api';

interface EventCardProps {
  event: EventResponse;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  // Format the date if it's available
  const formattedDate = event.eventDate ? new Date(event.eventDate).toLocaleDateString('en-US', {
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric'
  }) : 'Date not specified';

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 group">
      <div className="flex flex-col h-full gap-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2 group-hover:text-primary-600 transition-colors">
            <Tag size={20} /> {event.eventName}
          </h3>
          <p className="text-gray-500 text-sm italic mt-1">{event.eventDescription}</p>
        </div>
        
        <div className="space-y-2 mt-auto">
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <MapPin size={16} className="text-red-500 shrink-0" />
            <span className="font-medium">{event.eventLocation}</span>
          </div>
          
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <Calendar size={16} className="text-primary-500 shrink-0" />
            <span>{formattedDate}</span>
          </div>
          
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <Clock size={16} className="text-green-500 shrink-0" />
            <span>{new Date(event.eventDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
          
          <div className="pt-3 mt-3 border-t border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-1.5 py-1 px-3 bg-primary-50 rounded-full text-primary-700 text-xs font-semibold">
              <User size={12} /> {event.studentRollNumber}
            </div>
            <span className="text-xs text-gray-400">Registered Student: {event.studentName}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
