package com.example.eventservice.repository;

import com.example.eventservice.model.Event;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository interface for MongoDB operations on Event collection
 */
@Repository
public interface EventRepository extends MongoRepository<Event, String> {
    
    /**
     * Find all events registered for a specific student roll number
     * @param studentRollNumber The roll number to look up
     * @return List of Event objects
     */
    List<Event> findByStudentRollNumber(String studentRollNumber);
    
    /**
     * Find all events by event name
     */
    List<Event> findByEventName(String eventName);
}
