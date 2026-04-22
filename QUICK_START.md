# Launch Canvas - Quick Reference

## 🎯 Your System is Live!

| Component | URL | Status |
|-----------|-----|--------|
| **Frontend** | http://localhost:5173 | ✅ Running |
| **Backend API** | http://localhost:8080/api | ✅ Running |
| **H2 Console** | http://localhost:8080/api/h2-console | ✅ Ready |

---

## 📱 Demo Login
```
Email: admin@demo.com
Password: admin123
```

---

## 🔧 Terminal Commands (if servers stop)

### Start Frontend
```bash
cd frontend
npm run dev
```

### Start Backend
```bash
cd backend
mvn spring-boot:run -DskipTests
```

---

## 📋 What's Included

✅ Complete SaaS platform for coaching institutes
✅ Student & lead management
✅ Fee tracking & payment status
✅ Attendance records
✅ Notifications system
✅ Role-based access (Admin, Staff, Accountant, Teacher)
✅ JWT authentication
✅ Mobile responsive UI
✅ Production-ready code

---

## 🚀 Next Actions

1. **Explore the dashboard** - http://localhost:5173
2. **Review API docs** - See `API_GUIDE.md`
3. **Test API endpoints** - Use Postman with the Bearer token from login
4. **Check code** - Backend in `backend/src/`, Frontend in `frontend/src/`
5. **Deploy** - Follow `DEPLOYMENT.md` when ready

---

## 💡 File Structure
```
.
├── backend/                 # Spring Boot API
├── frontend/               # React dashboard
├── db/                     # Database schema & seed data
├── API_GUIDE.md           # API endpoints reference
├── DEPLOYMENT.md          # Production deployment
├── REVENUE_PLAYBOOK.md    # GTM & pricing strategy
├── LOCAL_SETUP.md         # This setup guide
└── README.md              # Full documentation
```

---

**System: Launch Canvas** | **Status: Ready for Demo** ✅
