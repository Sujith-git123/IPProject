package com.example.studentservice.service;

import com.example.studentservice.dto.StudentDto.RegistrationRequest;
import com.example.studentservice.dto.StudentDto.LoginRequest;
import com.example.studentservice.dto.StudentDto.Response;
import com.example.studentservice.dto.StudentDto.ApiResponse;
import com.example.studentservice.model.Student;
import com.example.studentservice.repository.StudentRepository;
import com.example.studentservice.exception.StudentApiException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

/**
 * Service Layer for Student Management Logic
 */
@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    /**
     * Register a new student
     */
    public ApiResponse<Response> register(RegistrationRequest request) {
        // Check for duplicates
        if (studentRepository.existsByEmail(request.getEmail())) {
            throw new StudentApiException("Email already exists", HttpStatus.CONFLICT);
        }
        if (studentRepository.existsByRollNumber(request.getRollNumber())) {
            throw new StudentApiException("Roll number already exists", HttpStatus.CONFLICT);
        }

        // Map DTO to Model
        Student student = new Student();
        student.setRollNumber(request.getRollNumber());
        student.setName(request.getName());
        student.setEmail(request.getEmail());
        student.setPassword(request.getPassword()); // In production, hash this!

        // Save
        Student savedStudent = studentRepository.save(student);

        // Map Model back to Response DTO
        Response response = Response.fromEntity(savedStudent);
        return new ApiResponse<>("Student registered successfully", response);
    }

    /**
     * Authenticate a student
     */
    public ApiResponse<Response> login(LoginRequest request) {
        Student student = studentRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new StudentApiException("Invalid email or password", HttpStatus.UNAUTHORIZED));

        // Simple plain text password check for lab purposes
        if (!student.getPassword().equals(request.getPassword())) {
            throw new StudentApiException("Invalid email or password", HttpStatus.UNAUTHORIZED);
        }

        Response response = Response.fromEntity(student);
        return new ApiResponse<>("Login successful", response);
    }

    /**
     * Get student by roll number
     */
    public Response getByRollNumber(String rollNumber) {
        return studentRepository.findByRollNumber(rollNumber)
                .map(Response::fromEntity)
                .orElseThrow(() -> new StudentApiException("Student not found", HttpStatus.NOT_FOUND));
    }
}
