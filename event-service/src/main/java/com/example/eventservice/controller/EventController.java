package com.example.eventservice.controller;

import com.example.eventservice.model.Event;
import com.example.eventservice.service.EventService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST Controller for Event Service APIs
 */
@RestController
@RequestMapping("/events")
@CrossOrigin(origins = "*") // Allow all frontend dev ports (Vite sometimes uses 5174)
public class EventController {

    private final EventService eventService;

    public EventController(EventService eventService) {
        this.eventService = eventService;
    }

    /**
     * Endpoint to Register a Student for an Event
     */
    @PostMapping
    public ResponseEntity<Event> createEvent(@RequestBody Event event) {
        Event savedEvent = eventService.createEvent(event);
        return new ResponseEntity<>(savedEvent, HttpStatus.CREATED);
    }

    /**
     * Endpoint to List All Registered Events
     */
    @GetMapping
    public ResponseEntity<List<Event>> getAllEvents() {
        return new ResponseEntity<>(eventService.getAllEvents(), HttpStatus.OK);
    }

    /**
     * Endpoint to Fetch Events for a Specific Student Roll Number
     * Required by frontend to display event participation dashboard
     */
    @GetMapping("/student/{rollNumber}")
    public ResponseEntity<List<Event>> getByStudentRollNumber(@PathVariable String rollNumber) {
        List<Event> events = eventService.getEventsByStudentRollNumber(rollNumber);
        return new ResponseEntity<>(events, HttpStatus.OK);
    }
}
