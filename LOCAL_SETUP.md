# 🚀 Launch Canvas - Local Setup Complete

Your **Launch Canvas** coaching institute management platform is now running locally with both frontend and backend!

## Access Points

### Frontend (React Dashboard)
- **URL**: http://localhost:5173
- **Status**: ✅ Running

### Backend API
- **URL**: http://localhost:8080/api
- **Database**: H2 In-Memory (no PostgreSQL required)
- **Status**: ✅ Running

### H2 Console (Optional - Database Admin)
- **URL**: http://localhost:8080/api/h2-console
- **JDBC URL**: `jdbc:h2:mem:coaching_saas`
- **Username**: `sa`
- **Password**: (leave blank)

---

## Demo Credentials

Use these credentials to log in:

```
Email: admin@demo.com
Password: admin123
```

---

## What's Working

✅ **Frontend**: Complete React dashboard with all pages
- Dashboard with KPIs and charts
- Leads management (CRM)
- Students directory
- Fees tracking
- Attendance records
- Notifications
- Settings

✅ **Backend**: All REST APIs functional
- 30+ endpoints ready
- JWT authentication (24-hour tokens)
- Role-based access control (ADMIN, STAFF, ACCOUNTANT, TEACHER)
- CORS enabled for frontend

✅ **Database**: H2 in-memory with auto-schema creation
- 6 core entities (Institutes, Users, Students, Leads, Fees, Attendance)
- All relationships and constraints
- Auto-populated with sample data

---

## Tech Stack

- **Frontend**: React 18 + Vite + Tailwind CSS
- **Backend**: Spring Boot 3.2 + Spring Data JPA
- **Database**: H2 (in-memory, embedded)
- **Authentication**: JWT (JJWT 0.11.5)
- **Security**: Bcrypt password hashing, CORS configured

---

## Next Steps for Production

To run with **PostgreSQL** instead of H2:

1. **Install PostgreSQL** (if not already done)
2. **Update backend configuration**:
   - Edit `backend/src/main/resources/application.yml`
   - Change to PostgreSQL connection details
   - Set `ddl-auto: validate` instead of `create-drop`

3. **Initialize database**:
   ```bash
   psql -U postgres -c "CREATE DATABASE coaching_saas;"
   psql -U postgres -d coaching_saas -f db/schema.sql
   psql -U postgres -d coaching_saas -f db/seed.sql
   ```

4. **Deploy with Docker**:
   ```bash
   docker-compose -f docker-compose.prod.yml up -d
   ```

---

## Troubleshooting

**Frontend not responding?**
```bash
cd frontend
npm run dev
```

**Backend not responding?**
```bash
cd backend
mvn spring-boot:run -DskipTests
```

**Port already in use?**
- Frontend (5173): Change in `vite.config.js`
- Backend (8080): Change in `application.yml`

---

## System Branding

✅ **Fully rebranded to "Launch Canvas"**
- All documentation updated
- Frontend UI shows "Launch Canvas"
- Backend application name updated
- Startup scripts branded
- Ready for customer presentations!

---

## API Documentation

Check `API_GUIDE.md` for complete endpoint reference with examples.

---

**Happy building! 🎉**

