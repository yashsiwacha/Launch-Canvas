# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Option 1: Docker (Easiest)

#### Windows
```bash
# Run the batch file
start.bat

# Wait for "Launch Canvas is ready!"
# Visit http://localhost:5173
```

#### Mac/Linux
```bash
# Make script executable
chmod +x start.sh

# Run the script
./start.sh

# Visit http://localhost:5173
```

### Option 2: Manual Setup

#### Backend
```bash
cd backend
mvn spring-boot:run
# Backend runs on http://localhost:8080
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
# Frontend runs on http://localhost:5173
```

#### Database
```bash
# Install PostgreSQL and start service
# Create database
psql -U postgres
CREATE DATABASE coaching_saas;

# Run migrations
\c coaching_saas
\i path/to/db/schema.sql
\i path/to/db/seed.sql
```

---

## 📖 First Steps

### 1. Login
- Visit http://localhost:5173
- Email: `admin@demo.com`
- Password: `admin123`

### 2. Explore Dashboard
- View key metrics (students, revenue, pending fees, leads)
- See monthly charts

### 3. Try Each Module

#### Leads
- Click "Leads" in sidebar
- See pre-loaded leads
- Click lead to view details
- Mark as "Followed Up"
- Update status to "Converted"

#### Students
- Click "Students"
- View all enrolled students
- Add new student
- View student details

#### Fees
- Click "Fees"
- See pending and paid fees
- Record a payment
- View fee status

#### Attendance
- Click "Attendance"
- Mark attendance for today
- Toggle presence for students
- View attendance records

### 4. Book a Demo
- Click "Book Demo" on landing page
- Fill out inquiry form
- Schedule a walkthrough

---

## 🔧 Configuration

### API Base URL
Edit `frontend/.env.local`:
```
VITE_API_BASE_URL=http://localhost:8080/api
```

### Database Credentials
Edit `backend/src/main/resources/application.yml`:
```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/coaching_saas
    username: postgres
    password: postgres
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find process using port 5173
lsof -i :5173
kill -9 <PID>

# Or use a different port
npm run dev -- --port 5174
```

### Database Connection Failed
```bash
# Check PostgreSQL is running
psql -U postgres -c "SELECT 1"

# If error, start PostgreSQL service
# Windows: Services > PostgreSQL > Start
# Mac: brew services start postgresql@15
# Linux: sudo systemctl start postgresql
```

### Frontend Can't Connect to Backend
```bash
# Verify backend is running
curl http://localhost:8080/api/health

# Check CORS configuration in SecurityConfig.java
# Make sure frontend origin is allowed
```

### Maven Build Failed
```bash
# Clean build
mvn clean install

# If still failing, update Maven
mvn --version
# Should be 3.6+
```

---

## 📚 Project Structure

```
coaching-saas/
├── backend/                    # Spring Boot API
│   ├── src/main/java/
│   │   └── com/coaching/
│   │       ├── controller/    # REST endpoints
│   │       ├── service/       # Business logic
│   │       ├── repository/    # Database access
│   │       ├── model/         # JPA entities
│   │       ├── dto/           # Request/Response
│   │       ├── config/        # Security, CORS
│   │       └── util/          # JWT utilities
│   ├── pom.xml               # Dependencies
│   └── Dockerfile            # Docker config
│
├── frontend/                  # React app
│   ├── src/
│   │   ├── pages/            # Page components
│   │   ├── components/       # Reusable components
│   │   ├── services/         # API client
│   │   ├── context/          # State management
│   │   ├── data/             # Mock data
│   │   ├── App.jsx           # Main app
│   │   └── main.jsx          # Entry point
│   ├── package.json          # Dependencies
│   ├── vite.config.js        # Vite config
│   ├── tailwind.config.js    # Tailwind config
│   └── Dockerfile            # Docker config
│
├── db/
│   ├── schema.sql            # Database schema
│   └── seed.sql              # Sample data
│
├── docker-compose.yml        # Local dev setup
├── docker-compose.prod.yml   # Production setup
├── README.md                 # Full documentation
├── API_GUIDE.md             # API reference
├── DEPLOYMENT.md            # Deployment guide
└── MVP_LAUNCH_CHECKLIST.md # Launch checklist
```

---

## 🚀 Next Steps

1. **Explore the app** - Click around and understand the UI
2. **Read API documentation** - See `API_GUIDE.md` for all endpoints
3. **Deploy locally** - Get it running on your machine
4. **Customize demo data** - Edit `db/seed.sql` with your data
5. **Deploy to production** - Follow `DEPLOYMENT.md`

---

## 💡 Tips

- **Dark mode**: Add dark mode toggle in Navbar (future feature)
- **Real data**: Replace seed.sql with your institute's data
- **Customization**: Update colors in `frontend/tailwind.config.js`
- **API testing**: Use Postman to test endpoints
- **Database**: Use DBeaver or PgAdmin for database management

---

**Version**: 1.0.0
**Last Updated**: April 22, 2026
