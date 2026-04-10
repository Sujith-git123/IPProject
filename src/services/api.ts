import { 
  StudentRegistrationRequest, 
  StudentLoginRequest, 
  StudentResponse, 
  EventResponse 
} from '../types/api';

// Configurable API Base URLs
const STUDENT_SERVICE_URL = 'http://localhost:8081/students';
const EVENT_SERVICE_URL = 'http://localhost:8082/events';

/**
 * Custom Error Class for API responses
 */
export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
    this.name = 'ApiError';
  }
}

/**
 * Handle fetch responses uniformly
 */
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let errorMessage = `Request failed with status ${response.status}`;
    try {
      const errorData = await response.json();
      errorMessage = errorData.message || errorMessage;
    } catch (e) {
      // In case response is not JSON
    }
    throw new ApiError(errorMessage, response.status);
  }
  
  // Handle empty bodies
  const text = await response.text();
  return text ? JSON.parse(text) : {} as T;
}

export const registerStudent = async (data: StudentRegistrationRequest): Promise<StudentResponse> => {
  const response = await fetch(`${STUDENT_SERVICE_URL}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  
  const result = await handleResponse<{message: string, student: StudentResponse}>(response);
  return result.student;
};

export const loginStudent = async (data: StudentLoginRequest): Promise<StudentResponse> => {
  const response = await fetch(`${STUDENT_SERVICE_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  
  const result = await handleResponse<{message: string, student: StudentResponse}>(response);
  return result.student;
};

export const getStudentEventsByRollNumber = async (rollNumber: string): Promise<EventResponse[]> => {
  const response = await fetch(`${EVENT_SERVICE_URL}/student/${rollNumber}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  
  return handleResponse<EventResponse[]>(response);
};

export const createEventRegistration = async (eventData: Omit<EventResponse, 'id'>): Promise<EventResponse> => {
  const response = await fetch(`${EVENT_SERVICE_URL}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(eventData),
  });
  
  return handleResponse<EventResponse>(response);
};
