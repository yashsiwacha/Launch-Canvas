# Launch Canvas - Coaching Institute Management Platform

Complete SaaS platform for managing coaching institutes with student management, fee tracking, attendance, and lead CRM.

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Java 17 (for local backend development)
- Node.js 18+ (for frontend development)
- PostgreSQL 15 (for local database)

### Setup with Docker (Recommended)

```bash
# Clone and navigate to project
cd coaching-saas

# Start all services (PostgreSQL, Backend, Frontend)
docker-compose up -d

# Access the application
# Frontend: http://localhost:5173
# Backend API: http://localhost:8080/api
```

### Setup Locally (Development)

#### 1. Database Setup
```bash
# Install PostgreSQL and start service
# Create database
psql -U postgres
CREATE DATABASE coaching_saas;

# Run schema and seed
psql -U postgres -d coaching_saas -f db/schema.sql
psql -U postgres -d coaching_saas -f db/seed.sql
```

#### 2. Backend Setup
```bash
cd backend

# Build
mvn clean install

# Run
mvn spring-boot:run
```

#### 3. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev

# Access at http://localhost:5173
```

## 📖 Demo Credentials

Email: `admin@demo.com`
Password: `admin123`

## 🏗️ Architecture

### Backend Stack
- **Framework**: Spring Boot 3.2
- **Database**: PostgreSQL 15
- **Authentication**: JWT
- **Build**: Maven
- **Language**: Java 17

### Frontend Stack
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Routing**: React Router v6

### API Structure
```
/api/
  /auth
    POST   /login
    POST   /register
  /students
    GET    /{id}
    GET    /institute/{instituteId}
    POST   /
    PUT    /{id}
    DELETE /{id}
  /leads
    GET    /{id}
    GET    /institute/{instituteId}
    POST   /
    PUT    /{id}
    PUT    /{id}/follow-up
    DELETE /{id}
  /fees
    GET    /{id}
    GET    /student/{studentId}
    GET    /institute/{instituteId}
    POST   /
    POST   /{id}/payment
    DELETE /{id}
  /attendance
    GET    /{id}
    GET    /student/{studentId}
    GET    /student/{studentId}/range
    GET    /institute/{instituteId}/date/{date}
    POST   /
    DELETE /{id}
```

## 📊 Database Schema

### Core Tables
- `institutes` - Coaching institute information
- `users` - Staff and admin users
- `students` - Student profiles and enrollment
- `leads` - Inquiry/lead pipeline
- `fees` - Fee plans and payment tracking
- `attendance` - Daily attendance records

## 🎯 Features

### Dashboard
- Real-time KPIs (students, revenue, pending fees, leads, attendance)
- Monthly admissions and collections charts
- Quick action cards

### Lead CRM
- Lead intake and status tracking
- Follow-up reminders and conversion tracking
- Lead source and pipeline analytics

### Student Management
- Student profiles with guardian details
- Batch and course assignment
- Active/inactive student filtering

### Fee Management
- Flexible fee plan creation
- Payment tracking and installments
- Due fee notifications
- Collection reports

### Attendance
- Daily marking interface
- Monthly reports per student
- Batch-wise attendance trends

### Notifications
- Announcement management
- Automated reminders for fees
- Exam alerts

## 🔐 Security

- **Authentication**: JWT tokens (24-hour expiration)
- **Password**: BCrypt hashing
- **CORS**: Configured for frontend origin
- **Input Validation**: Server-side validation on all endpoints
- **SQL Injection Protection**: JPA parameterized queries

## 📱 Mobile Responsive

All pages are designed mobile-first and responsive:
- Dashboard works on phones
- Forms are touch-friendly
- Tables have mobile overflow handling
- Navigation adapts to screen size

## 🚀 Deployment

### Deploy to Render.com

#### Backend Deployment

1. **Create PostgreSQL Database**
   - Add Render PostgreSQL instance
   - Get connection string

2. **Deploy Spring Boot**
   ```bash
   # Create new Web Service on Render
   - Build Command: mvn clean install
   - Start Command: java -jar target/coaching-saas-backend-1.0.0.jar
   - Environment Variables:
     SPRING_DATASOURCE_URL=postgresql://...
     SPRING_DATASOURCE_USERNAME=...
     SPRING_DATASOURCE_PASSWORD=...
     JWT_SECRET=your-production-secret-key
   ```

3. **Run Database Migrations**
   - Execute schema.sql and seed.sql on Render PostgreSQL

#### Frontend Deployment

1. **Deploy to Vercel**
   ```bash
   # Connect GitHub repo
   - Framework: Vite
   - Build Command: npm run build
   - Output Directory: dist
   - Environment Variable:
     VITE_API_BASE_URL=https://your-backend-url/api
   ```

2. **Or Deploy to Render**
   ```bash
   # Create new Static Site on Render
   - Build Command: npm install && npm run build
   - Publish Directory: dist
   ```

### Environment Variables (Production)

**Backend (.env)**
```
SPRING_DATASOURCE_URL=postgresql://user:pass@host:5432/coaching_saas
SPRING_DATASOURCE_USERNAME=postgres
SPRING_DATASOURCE_PASSWORD=secure_password
JWT_SECRET=your-secret-key-min-32-characters
JWT_EXPIRATION=86400000
```

**Frontend (.env.production)**
```
VITE_API_BASE_URL=https://your-api-domain.com/api
```

## 📈 Performance Optimization

- Database indexes on frequently queried columns
- Lazy loading for related entities
- Frontend code splitting with Vite
- Tailwind CSS purging for production build

## 🔄 CI/CD Pipeline

To set up automatic deployments:

1. **GitHub Actions** (optional setup)
2. **Render webhooks** - Auto deploy on push to main branch
3. **Docker image builds** - Optional for container deployments

## 🐛 Debugging

### Backend Logs
```bash
# Local development
tail -f backend/logs/application.log

# Docker
docker logs coaching-saas-backend
```

### Frontend Debugging
- Use React Developer Tools browser extension
- Open browser DevTools (F12)
- Check Network tab for API calls
- Check Console for errors

### Database Connection Issues
```bash
# Test connection
psql -h localhost -U postgres -d coaching_saas -c "SELECT 1"

# Check logs
docker logs coaching-saas-db
```

## 🤝 Contributing

This is an MVP product. For bug fixes or improvements:
1. Create a feature branch
2. Make changes
3. Test locally
4. Push and create PR

## 📄 License

Proprietary - Launch Canvas © 2026

## 📞 Support

- Email: support@coaching-saas.com
- Issue Tracker: GitHub Issues
- Documentation: See /docs folder

## 🗺️ Roadmap

- [ ] Automation SMS/WhatsApp notifications
- [ ] Payment gateway integration (Razorpay)
- [ ] Multi-branch support
- [ ] Mobile app (React Native)
- [ ] Analytics and reporting enhancements
- [ ] Timetable automation
- [ ] Teacher workload dashboard
- [ ] Student parent portal

---

**Version**: 1.0.0 MVP
**Last Updated**: April 2026
