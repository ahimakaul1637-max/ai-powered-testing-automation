INSERT INTO users (email, name, role)
VALUES ('demo@example.com', 'Demo Tester', 'admin')
ON CONFLICT (email) DO NOTHING;
