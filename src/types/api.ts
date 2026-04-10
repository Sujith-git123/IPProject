export interface StudentRegistrationRequest {
  rollNumber: string;
  name: string;
  email: string;
  password: string;
}

export interface StudentLoginRequest {
  email: string;
  password: string;
}

export interface StudentResponse {
  rollNumber: string;
  name: string;
  email: string;
}

export interface EventResponse {
  id?: string | number;
  studentName: string;
  studentRollNumber: string;
  eventName: string;
  eventLocation: string;
  eventDate: string;
  eventDescription: string;
}
