-- Institutes Table
CREATE TABLE IF NOT EXISTS institutes (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    phone_number VARCHAR(20),
    email VARCHAR(100),
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'ADMIN',
    institute_id BIGINT NOT NULL REFERENCES institutes(id) ON DELETE CASCADE,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_institute_id ON users(institute_id);

-- Students Table
CREATE TABLE IF NOT EXISTS students (
    id BIGSERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone_number VARCHAR(20),
    batch VARCHAR(50) NOT NULL,
    course VARCHAR(100),
    institute_id BIGINT NOT NULL REFERENCES institutes(id) ON DELETE CASCADE,
    guardian_details TEXT,
    active BOOLEAN DEFAULT TRUE,
    enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE INDEX idx_students_institute_id ON students(institute_id);
CREATE INDEX idx_students_batch ON students(batch);

-- Leads Table
CREATE TABLE IF NOT EXISTS leads (
    id BIGSERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    phone_number VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    status VARCHAR(20) NOT NULL DEFAULT 'NEW',
    interested_course VARCHAR(100),
    source VARCHAR(50),
    institute_id BIGINT NOT NULL REFERENCES institutes(id) ON DELETE CASCADE,
    notes TEXT,
    last_follow_up TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE INDEX idx_leads_institute_id ON leads(institute_id);
CREATE INDEX idx_leads_status ON leads(status);

-- Fees Table
CREATE TABLE IF NOT EXISTS fees (
    id BIGSERIAL PRIMARY KEY,
    student_id BIGINT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    amount NUMERIC(10,2) NOT NULL,
    month INTEGER NOT NULL,
    year INTEGER NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    paid_amount NUMERIC(10,2) DEFAULT 0.00,
    paid_at TIMESTAMP,
    remarks TEXT,
    institute_id BIGINT NOT NULL REFERENCES institutes(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE INDEX idx_fees_student_id ON fees(student_id);
CREATE INDEX idx_fees_institute_id ON fees(institute_id);
CREATE INDEX idx_fees_status ON fees(status);

-- Attendance Table
CREATE TABLE IF NOT EXISTS attendance (
    id BIGSERIAL PRIMARY KEY,
    student_id BIGINT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    present BOOLEAN NOT NULL,
    remarks TEXT,
    institute_id BIGINT NOT NULL REFERENCES institutes(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP,
    UNIQUE(student_id, date)
);

CREATE INDEX idx_attendance_student_id ON attendance(student_id);
CREATE INDEX idx_attendance_institute_id ON attendance(institute_id);
CREATE INDEX idx_attendance_date ON attendance(date);
