package com.example.eventservice;

import com.example.eventservice.model.Event;
import com.example.eventservice.repository.EventRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.util.List;

/**
 * Main Entry point for Event Service
 */
@SpringBootApplication
public class EventServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(EventServiceApplication.class, args);
	}

	/**
	 * Sample Data Seed for testing logic on startup
	 */
	@Bean
	public CommandLineRunner dataLoader(EventRepository repository) {
		return args -> {
			if (repository.count() == 0) {
				List<Event> sampleEvents = List.of(
						new Event(null, "Sujith", "3122245001173", "National Hackathon 2026", "Campus Auditorium", "2026-04-10T09:00:00", "24-hour intense coding competition."),
						new Event(null, "Sujith", "3122245001173", "TCS CodeVita Round 1", "Computer Lab 4", "2026-04-15T14:30:00", "Global competitive programming contest for students."),
						new Event(null, "Sujith", "3122245001173", "Academic Tech Symposium", "Main Stage", "2026-05-02T10:00:00", "Annual symposium for presenting research papers.")
				);
				repository.saveAll(sampleEvents);
				System.out.println("Sample event data seeded for student: 3122245001173");
			}
		};
	}
}
