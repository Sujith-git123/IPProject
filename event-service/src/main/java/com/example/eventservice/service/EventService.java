package com.example.eventservice.service;

import com.example.eventservice.model.Event;
import com.example.eventservice.repository.EventRepository;
import org.springframework.stereotype.Service;
import java.util.List;

/**
 * Service Layer for Event Registration and Retrieval Logic
 */
@Service
public class EventService {

    private final EventRepository eventRepository;

    public EventService(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    /**
     * Create a new event registration
     */
    public Event createEvent(Event event) {
        return eventRepository.save(event);
    }

    /**
     * Get all events
     */
    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }

    /**
     * Get events for a specific student
     */
    public List<Event> getEventsByStudentRollNumber(String rollNumber) {
        return eventRepository.findByStudentRollNumber(rollNumber);
    }
}
