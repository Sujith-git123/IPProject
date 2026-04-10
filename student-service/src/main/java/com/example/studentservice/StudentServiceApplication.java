package com.example.studentservice;

import com.example.studentservice.model.Student;
import com.example.studentservice.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

/**
 * Main Entry point for Student Service
 */
@SpringBootApplication
public class StudentServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(StudentServiceApplication.class, args);
	}

	/**
	 * Sample Data Seed for testing logic on startup
	 */
	@Bean
	public CommandLineRunner dataLoader(StudentRepository repository) {
		return args -> {
			if (repository.count() == 0) {
				Student s = new Student();
				s.setRollNumber("3122245001173");
				s.setName("Sujith");
				s.setEmail("sujith@gmail.com");
				s.setPassword("password123");
				repository.save(s);
				System.out.println("Sample student data seeded: Sujith");
			}
		};
	}
}
