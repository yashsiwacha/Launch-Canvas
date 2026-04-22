-- Sample institute
INSERT INTO institutes (name, description, city, state, phone_number, email, active)
VALUES ('Demo Coaching Institute', 'Premium coaching center', 'Bangalore', 'Karnataka', '9876543210', 'demo@coaching.com', true)
ON CONFLICT DO NOTHING;

-- Get institute ID for foreign key references
DO $$
DECLARE
    institute_id BIGINT;
BEGIN
    SELECT id INTO institute_id FROM institutes WHERE name = 'Demo Coaching Institute' LIMIT 1;
    
    -- Sample admin user (password: admin123)
    INSERT INTO users (email, password, full_name, role, institute_id, active)
    VALUES (
        'admin@demo.com',
        '$2a$10$N9qo8uLOickgx2ZMRZoMye6JcJFZGqv6x.v.kD5/5.8qzKY0jRu4i',
        'Admin User',
        'ADMIN',
        institute_id,
        true
    )
    ON CONFLICT DO NOTHING;

    -- Sample students
    INSERT INTO students (full_name, email, phone_number, batch, course, institute_id, active)
    VALUES
        ('Rajesh Kumar', 'rajesh@demo.com', '9876543211', 'Batch A', 'JEE Main', institute_id, true),
        ('Priya Singh', 'priya@demo.com', '9876543212', 'Batch A', 'JEE Main', institute_id, true),
        ('Arjun Patel', 'arjun@demo.com', '9876543213', 'Batch B', 'NEET', institute_id, true),
        ('Neha Gupta', 'neha@demo.com', '9876543214', 'Batch B', 'NEET', institute_id, true),
        ('Vikram Singh', 'vikram@demo.com', '9876543215', 'Batch A', 'JEE Main', institute_id, true)
    ON CONFLICT DO NOTHING;

    -- Sample leads
    INSERT INTO leads (full_name, phone_number, email, status, interested_course, source, institute_id)
    VALUES
        ('Ananya Sharma', '9876543220', 'ananya@example.com', 'NEW', 'JEE Main', 'Website', institute_id),
        ('Rohit Desai', '9876543221', 'rohit@example.com', 'CONTACTED', 'NEET', 'Referral', institute_id),
        ('Sneha Nair', '9876543222', 'sneha@example.com', 'INTERESTED', 'JEE Advanced', 'Walk-in', institute_id),
        ('Aditya Roy', '9876543223', 'aditya@example.com', 'FOLLOWED_UP', 'NEET', 'Website', institute_id),
        ('Ishita Malik', '9876543224', 'ishita@example.com', 'NEW', 'JEE Main', 'Social Media', institute_id)
    ON CONFLICT DO NOTHING;

    -- Sample fees (for all students)
    INSERT INTO fees (student_id, amount, month, year, status, paid_amount, institute_id)
    SELECT id, 5000, 4, 2026, 'PENDING', 0, institute_id FROM students WHERE institute_id = institute_id
    ON CONFLICT DO NOTHING;

    INSERT INTO fees (student_id, amount, month, year, status, paid_amount, paid_at, institute_id)
    SELECT id, 5000, 3, 2026, 'PAID', 5000, CURRENT_TIMESTAMP, institute_id FROM students WHERE institute_id = institute_id
    ON CONFLICT DO NOTHING;

    -- Sample attendance
    INSERT INTO attendance (student_id, date, present, institute_id)
    SELECT id, CURRENT_DATE, true, institute_id FROM students WHERE institute_id = institute_id
    ON CONFLICT DO NOTHING;

    INSERT INTO attendance (student_id, date, present, institute_id)
    SELECT id, CURRENT_DATE - INTERVAL '1 day', true, institute_id FROM students WHERE institute_id = institute_id LIMIT 3
    ON CONFLICT DO NOTHING;

END $$;
