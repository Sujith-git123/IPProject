# Student Events System - Backend Microservices Setup

This guide provides instructions to run the Spring Boot microservices for the Student Event Registration and Management System.

## 📁 Architecture Overview
The backend is split into two independent microservices, each with its own MongoDB database:

1. **Student Service (Port 8081)**: Handles student accounts, registration, and login. (DB: `studentdb`)
2. **Event Service (Port 8082)**: Manages event participation data for students. (DB: `eventdb`)

---

## 🛠️ Requirements
- **Java 17** or higher
- **Maven 3.x**
- **MongoDB** (Running on `localhost:27017`)
- **Node.js & npm** (For the Frontend)

---

## 🚀 How to Run the Backend

### 1. Start MongoDB
Ensure your local MongoDB instance is running at `mongodb://localhost:27017`.
The services will automatically create the databases (`studentdb` and `eventdb`) on startup.

### 2. Run Student Service
Open a new terminal/IDE window:
```bash
cd student-service
mvn spring-boot:run
```
- **Base URL**: `http://localhost:8081/students`
- **Endpoints**:
  - `POST /register`: New student signup
  - `POST /login`: Student login validation
  - `GET /{rollNumber}`: Retrieve profile by roll number

### 3. Run Event Service
Open another terminal/IDE window:
```bash
cd event-service
mvn spring-boot:run
```
- **Base URL**: `http://localhost:8082/events`
- **Endpoints**:
  - `GET /student/{rollNumber}`: Get events for a specific student (Used by Frontend)
  - `GET /`: List all events
  - `POST /`: Register for an event manually

---

## 📋 API Test Examples (Postman/Curl)

### 1. Register Student
**POST** `http://localhost:8081/students/register`
```json
{
  "rollNumber": "3122245001173",
  "name": "Sujith",
  "email": "sujith@gmail.com",
  "password": "password123"
}
```

### 2. Login Student
**POST** `http://localhost:8081/students/login`
```json
{
  "email": "sujith@gmail.com",
  "password": "password123"
}
```

### 3. Get Student Events
**GET** `http://localhost:8082/events/student/3122245001173`
(Returns a list of event cards for the student)

---

## 🔗 Frontend Integration
The React frontend (Port 5173) is already configured to talk to these ports. 
- Ensure **CORS** is enabled on the backend (configured in `*Controller.java` classes) to allow requests from `http://localhost:5173`.

## 📈 Future Improvements
- **Security**: Implement **Spring Security** with **BCrypt** for password encryption.
- **Service Discovery**: Integrate **Spring Cloud Netflix Eureka** for automatic service registration.
- **Config Server**: Use **Spring Cloud Config** to manage property files externally.
- **API Gateway**: Add **Spring Cloud Gateway** for a single entry point to all microservices.
- **JWT**: Secure the communication with JSON Web Tokens.
