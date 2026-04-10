package com.example.studentservice.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import com.example.studentservice.model.Student;

public class StudentDto {

    public static class RegistrationRequest {
        @NotBlank(message = "Roll number is required")
        private String rollNumber;
        
        @NotBlank(message = "Name is required")
        private String name;
        
        @Email(message = "Invalid email format")
        @NotBlank(message = "Email is required")
        private String email;
        
        @NotBlank(message = "Password is required")
        @Size(min = 6, message = "Password must be at least 6 characters long")
        private String password;

        public RegistrationRequest() {}

        public String getRollNumber() { return rollNumber; }
        public void setRollNumber(String rollNumber) { this.rollNumber = rollNumber; }
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    public static class LoginRequest {
        @Email(message = "Invalid email format")
        @NotBlank(message = "Email is required")
        private String email;
        
        @NotBlank(message = "Password is required")
        private String password;

        public LoginRequest() {}

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    public static class Response {
        private String rollNumber;
        private String name;
        private String email;
        
        public Response() {}
        
        public Response(String rollNumber, String name, String email) {
            this.rollNumber = rollNumber;
            this.name = name;
            this.email = email;
        }

        public String getRollNumber() { return rollNumber; }
        public void setRollNumber(String rollNumber) { this.rollNumber = rollNumber; }
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }

        public static Response fromEntity(Student student) {
            return new Response(student.getRollNumber(), student.getName(), student.getEmail());
        }
    }

    public static class ApiResponse<T> {
        private String message;
        private T student;

        public ApiResponse() {}

        public ApiResponse(String message, T student) {
            this.message = message;
            this.student = student;
        }

        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
        public T getStudent() { return student; }
        public void setStudent(T student) { this.student = student; }
    }
}
