# API Integration Guide

## Authentication Flow

### 1. User Registration
```javascript
POST /api/auth/register
Content-Type: application/json

{
  "email": "admin@myinstitute.com",
  "password": "secure_password",
  "fullName": "Institute Admin",
  "instituteName": "My Coaching Institute"
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "userId": 1,
  "email": "admin@myinstitute.com",
  "fullName": "Institute Admin",
  "role": "ADMIN",
  "instituteId": 1
}
```

### 2. User Login
```javascript
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@myinstitute.com",
  "password": "secure_password"
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "userId": 1,
  "email": "admin@myinstitute.com",
  "fullName": "Institute Admin",
  "role": "ADMIN",
  "instituteId": 1
}
```

### 3. Using Authentication Token
```javascript
// Add to all authenticated requests
Authorization: Bearer <token_from_login>
```

## Student Management

### Create Student
```javascript
POST /api/students
Authorization: Bearer <token>
Content-Type: application/json

{
  "fullName": "Rajesh Kumar",
  "email": "rajesh@email.com",
  "phoneNumber": "9876543210",
  "batch": "Batch A",
  "course": "JEE Main",
  "institute": { "id": 1 },
  "guardianDetails": "Father: Raj Kumar, Contact: 9876543211"
}
```

### Get All Students
```javascript
GET /api/students/institute/{instituteId}
Authorization: Bearer <token>
```

### Update Student
```javascript
PUT /api/students/{studentId}
Authorization: Bearer <token>
Content-Type: application/json

{
  "fullName": "Rajesh Kumar",
  "batch": "Batch B",
  "course": "JEE Advanced"
}
```

### Deactivate Student
```javascript
DELETE /api/students/{studentId}
Authorization: Bearer <token>
```

## Lead Management

### Create Lead
```javascript
POST /api/leads
Authorization: Bearer <token>
Content-Type: application/json

{
  "fullName": "Ananya Sharma",
  "phoneNumber": "9876543220",
  "email": "ananya@example.com",
  "status": "NEW",
  "interestedCourse": "JEE Main",
  "source": "Website",
  "institute": { "id": 1 },
  "notes": "Interested in morning batch"
}
```

### Get All Leads
```javascript
GET /api/leads/institute/{instituteId}
Authorization: Bearer <token>
```

### Update Lead Status
```javascript
PUT /api/leads/{leadId}
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "CONTACTED",
  "notes": "Called on 22-04-2026"
}
```

### Mark Follow-up
```javascript
PUT /api/leads/{leadId}/follow-up
Authorization: Bearer <token>
```

## Fee Management

### Create Fee
```javascript
POST /api/fees
Authorization: Bearer <token>
Content-Type: application/json

{
  "student": { "id": 1 },
  "amount": 5000,
  "month": 4,
  "year": 2026,
  "status": "PENDING",
  "institute": { "id": 1 }
}
```

### Get Student's Fees
```javascript
GET /api/fees/student/{studentId}
Authorization: Bearer <token>
```

### Record Payment
```javascript
POST /api/fees/{feeId}/payment?amount=2500
Authorization: Bearer <token>
```

### Get Pending Fees Report
```javascript
GET /api/fees/institute/{instituteId}
Authorization: Bearer <token>
```

## Attendance Management

### Mark Attendance
```javascript
POST /api/attendance
Authorization: Bearer <token>
Content-Type: application/json

{
  "student": { "id": 1 },
  "date": "2026-04-22",
  "present": true,
  "institute": { "id": 1 }
}
```

### Get Daily Attendance
```javascript
GET /api/attendance/institute/{instituteId}/date/{date}
Authorization: Bearer <token>
```

### Get Student's Monthly Attendance
```javascript
GET /api/attendance/student/{studentId}/range?startDate=2026-04-01&endDate=2026-04-30
Authorization: Bearer <token>
```

## Error Handling

All errors follow this format:
```json
{
  "message": "Error description",
  "status": 400,
  "timestamp": "2026-04-22T10:30:00Z"
}
```

Common Status Codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized (invalid/expired token)
- 403: Forbidden
- 404: Not Found
- 500: Server Error

## Rate Limiting

- Login/Register: 10 requests per minute per IP
- API calls: 100 requests per minute per user
- Exceeding limits returns 429 Too Many Requests

## Pagination (Future Implementation)

```javascript
GET /api/students/institute/{instituteId}?page=0&size=20&sort=fullName,asc
```

## Webhook Support (Future)

Planned webhooks:
- Lead created
- Student enrolled
- Fee payment received
- Attendance marked

---

**API Version**: 1.0.0
**Last Updated**: April 2026
