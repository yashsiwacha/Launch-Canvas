# CoachingOS - Separated Applications

This monorepo now contains three completely separate applications:

## Folder Structure

```
coaching-saas/
├── backend/                    # Spring Boot API (port 8080)
├── marketing/                  # EduGrowth CRM Marketing Website (port 5173)
├── management/                 # CoachingOS Management System (port 5174)
├── db/                        # Database schema and seeds
└── [other config files]
```

## Applications Overview

### 1. **Marketing Website** (`/marketing`)
- **Product**: EduGrowth CRM
- **Port**: 5173
- **Purpose**: Public marketing and sales landing page
- **Features**: 
  - Feature showcase
  - Pricing information
  - Lead capture CTAs
  - Links to management system login

**Start Development:**
```bash
cd marketing
npm install
npm run dev
```

**Build:**
```bash
cd marketing
npm run build
```

---

### 2. **Management System** (`/management`)
- **Product**: CoachingOS
- **Port**: 5174
- **Purpose**: Complete operations and admissions management platform
- **Features**:
  - Authenticated dashboard
  - Student management
  - Fee tracking
  - Attendance system
  - Staff/teacher management
  - Salary administration
  - Assignments and timetables
  - Lead management (internal)
  - Settings and configuration

**Start Development:**
```bash
cd management
npm install
npm run dev
```

**Build:**
```bash
cd management
npm run build
```

---

### 3. **Backend API** (`/backend`)
- **Port**: 8080
- **Framework**: Spring Boot
- **Database**: PostgreSQL / H2 (dev)

**Start Development:**
```bash
cd backend
mvn spring-boot:run "-Dspring-boot.run.jvmArguments=-Dspring.devtools.restart.enabled=false"
```

---

## Running Everything Locally

**Terminal 1 - Backend API:**
```bash
cd backend
mvn spring-boot:run
```

**Terminal 2 - Marketing Website:**
```bash
cd marketing
npm run dev
```

**Terminal 3 - Management System:**
```bash
cd management
npm run dev
```

Then open:
- Marketing: http://localhost:5173
- Management: http://localhost:5174
- API: http://localhost:8080

---

## Key Differences from Previous Setup

### Before
- Single `frontend/` folder mixed marketing landing page + management app
- Both shared same routing namespace
- One build artifact for both products

### After
- **Separate folder**: `/marketing` and `/management` are independent React apps
- **Separate dependencies**: Each app has its own `package.json`
- **Separate builds**: Each app builds to its own `dist/` directory
- **Separate branding**: Different navbar logos, titles, and identity
- **Separate routing**: No path conflicts between products
- **Production ready**: Can be deployed to separate domains/subdomains (e.g., `www.edugrowth.com` and `app.coachingos.com`)

---

## Deployment

### Production Build

**Marketing Website:**
```bash
cd marketing
npm run build
# Output: marketing/dist/
```

**Management System:**
```bash
cd management
npm run build
# Output: management/dist/
```

Both can be deployed independently to:
- Different domains
- Different servers
- Different CDNs
- Different cloud providers

---

## API Integration

Both frontend apps connect to the same backend API at `http://localhost:8080/api`  
(configurable via `VITE_API_BASE_URL` environment variable)

**To change API URL:**
```bash
# For marketing
cd marketing
VITE_API_BASE_URL=https://api.yourcompany.com npm run build

# For management
cd management
VITE_API_BASE_URL=https://api.yourcompany.com npm run build
```

---

## Demo Credentials

Available in the management system login page:

- **Admin**: admin@demo.com / admin123
- **Staff**: staff@demo.com / staff123
- **Accounts**: accounts@demo.com / accounts123
- **Teacher (Physics)**: teacher.physics@demo.com / teacher123
- **Teacher (Maths)**: teacher.maths@demo.com / teacher123
- **Students**: Various student accounts with login credentials displayed

---

## File Structure

### Marketing App
```
marketing/
├── src/
│   ├── App.jsx               # Simple routing (just landing)
│   ├── main.jsx              # Entry point
│   ├── index.css             # Tailwind + custom styles
│   └── pages/
│       └── LandingPage.jsx   # Public marketing page
├── package.json
├── vite.config.js
├── tailwind.config.js
└── index.html
```

### Management App
```
management/
├── src/
│   ├── App.jsx               # Auth routing + app routes
│   ├── main.jsx              # Entry point
│   ├── index.css             # Tailwind + custom styles
│   ├── context/
│   │   └── AppContext.jsx    # Shared app state
│   ├── components/           # Navbar, Sidebar, Layout, etc.
│   ├── pages/                # Dashboard, Students, Fees, etc.
│   ├── services/
│   │   └── apiClient.js      # API client with auth
│   └── data/
├── package.json
├── vite.config.js
├── tailwind.config.js
└── index.html
```

---

## Next Steps

1. **Update old frontend folder**: Can be archived or deleted as it's no longer used
2. **Update Docker configs**: Point to separate apps
3. **Update CI/CD**: Build and deploy marketing and management independently
4. **Set up separate subdomains**: In production, use `www.edugrowth.com` and `app.coachingos.com`

