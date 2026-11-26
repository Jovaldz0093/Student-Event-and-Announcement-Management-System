CREATE DATABASE IF NOT EXISTS student_event_announcement;

use student_event_announcement;

-- Students Table
CREATE TABLE students (
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    student_number VARCHAR(20) NOT NULL UNIQUE,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    course VARCHAR(100),
    year_level INT
);

-- Events Table
CREATE TABLE events (
    event_id INT AUTO_INCREMENT PRIMARY KEY,
    event_title VARCHAR(150) NOT NULL,
    description TEXT,
    event_date DATE NOT NULL,
    event_time TIME NOT NULL,
    location VARCHAR(150) NOT NULL,
    organizer VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Announcements Table
CREATE TABLE announcements (
    announcement_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    content TEXT NOT NULL,
    announcement_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    event_id INT,
    FOREIGN KEY (event_id) REFERENCES events(event_id)
        ON DELETE SET NULL
        ON UPDATE CASCADE
);

-- Event Registration Table
CREATE TABLE registrations (
    registration_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    event_id INT NOT NULL,
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('Registered', 'Cancelled') DEFAULT 'Registered',

    FOREIGN KEY (student_id) REFERENCES students(student_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    FOREIGN KEY (event_id) REFERENCES events(event_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    UNIQUE(student_id, event_id)
);

-- Add the Event Feedback table
CREATE TABLE event_feedback (
    feedback_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    event_id INT NOT NULL,
    rating INT NOT NULL,
    comments TEXT,
    feedback_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    -- One feedback per student per event
    UNIQUE (student_id, event_id),

    -- Feedback must belong to an existing registration
    FOREIGN KEY (student_id, event_id)
        REFERENCES registrations(student_id, event_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    -- Rating must be between 1 and 5
    CONSTRAINT chk_feedback_rating
        CHECK (rating BETWEEN 1 AND 5)
);

