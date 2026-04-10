package com.example.studentservice.exception;

import org.springframework.http.HttpStatus;

/**
 * Base application-specific exception carrying an HTTP status
 */
public class StudentApiException extends RuntimeException {

    private final HttpStatus status;

    public StudentApiException(String message, HttpStatus status) {
        super(message);
        this.status = status;
    }

    public HttpStatus getStatus() {
        return status;
    }
}
