package com.example.studentservice.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestTemplate;

/**
 * Configuration for Internal Microservice Communication
 */
@Configuration
public class ClientConfig {

    /**
     * Define RestTemplate as a Bean for internal service calls
     */
    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}

/**
 * Example usage in a Service class (Commented out)
 *
 * @Service
 * @RequiredArgsConstructor
 * public class StudentCompositeService {
 *     private final RestTemplate restTemplate;
 *     private static final String EVENT_URL = "http://localhost:8082/events/student/";
 *
 *     public StudentWithEvents getStudentAndEvents(String rollNumber) {
 *         // Call local DB for student
 *         Student student = repository.findByRollNumber(rollNumber);
 *         
 *         // Call remote service for events
 *         List events = restTemplate.getForObject(EVENT_URL + rollNumber, List.class);
 *         
 *         return new StudentWithEvents(student, events);
 *     }
 * }
 */
