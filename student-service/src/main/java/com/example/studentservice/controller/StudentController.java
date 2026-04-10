package com.example.studentservice.controller;

import com.example.studentservice.dto.StudentDto.RegistrationRequest;
import com.example.studentservice.dto.StudentDto.LoginRequest;
import com.example.studentservice.dto.StudentDto.Response;
import com.example.studentservice.dto.StudentDto.ApiResponse;
import com.example.studentservice.service.StudentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
/**
 * REST Controller for Student Service APIs
 */
@RestController
@RequestMapping("/students")
@CrossOrigin(origins = "*") // Allow all frontend dev ports (Vite sometimes uses 5174)
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    /**
     * Endpoint to Register a New Student
     */
    @PostMapping("/register")
    public ResponseEntity<ApiResponse<Response>> register(@RequestBody @Valid RegistrationRequest request) {
        ApiResponse<Response> response = studentService.register(request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    /**
     * Endpoint for Student Login
     */
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<Response>> login(@RequestBody @Valid LoginRequest request) {
        ApiResponse<Response> response = studentService.login(request);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    /**
     * Endpoint to Get Student Details by Roll Number
     */
    @GetMapping("/{rollNumber}")
    public ResponseEntity<Response> getByRollNumber(@PathVariable String rollNumber) {
        Response response = studentService.getByRollNumber(rollNumber);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }
}
