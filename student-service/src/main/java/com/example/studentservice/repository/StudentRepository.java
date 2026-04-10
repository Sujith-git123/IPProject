package com.example.studentservice.repository;

import com.example.studentservice.model.Student;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository interface for MongoDB operations on Student collection
 */
@Repository
public interface StudentRepository extends MongoRepository<Student, String> {
    
    /**
     * Find a student by their email address
     * @param email The registered email ID
     * @return Optional containing the Student if found
     */
    Optional<Student> findByEmail(String email);
    
    /**
     * Find a student by their roll number
     * @param rollNumber The student's unique academic roll number
     * @return Optional containing the Student if found
     */
    Optional<Student> findByRollNumber(String rollNumber);
    
    /**
     * Check if a student exists with the given email address
     * @param email The email to check
     * @return true if exists
     */
    boolean existsByEmail(String email);
    
    /**
     * Check if a student exists with the given roll number
     * @param rollNumber The roll number to check
     * @return true if exists
     */
    boolean existsByRollNumber(String rollNumber);
}
