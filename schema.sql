CREATE DATABASE IF NOT EXISTS attendance_db;
USE attendance_db;

CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    status ENUM('Present', 'Absent', 'Pending') DEFAULT 'Pending'
);

INSERT INTO students (name, status) VALUES 
('Alice Johnson', 'Pending'),
('Bob Smith', 'Pending'),
('Charlie Brown', 'Pending');