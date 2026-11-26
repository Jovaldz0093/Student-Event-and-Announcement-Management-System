
USE student_event_announcement;

-- =====================================
-- 1. ORIGINAL STUDENTS
-- =====================================

INSERT INTO students
(student_id, student_number, first_name, last_name, email, course, year_level)
VALUES
(1, '2026-0001', 'Juan', 'Dela Cruz', 'juan@email.com', 'BSIT', 3),
(2, '2026-0002', 'Maria', 'Santos', 'maria@email.com', 'BSIT', 2),
(3, '2026-0003', 'Pedro', 'Reyes', 'pedro@email.com', 'BSCS', 3);

-- Generate students 4 to 50

INSERT INTO students
(student_number, first_name, last_name, email, course, year_level)
WITH RECURSIVE numbers AS (
    SELECT 4 AS n
    UNION ALL
    SELECT n + 1 FROM numbers WHERE n < 50
)
SELECT
    CONCAT('2026-', LPAD(n, 4, '0')),
    CONCAT('Student', n),
    CONCAT('Last', n),
    CONCAT('student', n, '@email.com'),
    ELT(MOD(n, 4) + 1, 'BSIT', 'BSCS', 'BSIS', 'BSBA'),
    MOD(n - 1, 4) + 1
FROM numbers;

-- =====================================
-- 2. ORIGINAL EVENTS
-- =====================================

INSERT INTO events
(event_id, event_title, description, event_date, event_time,
 location, organizer, created_at)
VALUES
(1, 'IT Students Seminar 2026',
 'A seminar about emerging technologies and career opportunities in Information Technology.',
 '2026-09-15', '09:00:00', 'University Auditorium',
 'College of Sciences', '2026-10-14 13:38:08'),

(2, 'Intramurals 2026',
 'Annual sports and recreational event for students.',
 '2026-10-05', '08:00:00', 'University Gymnasium',
 'Student Affairs Office', '2026-10-14 13:38:08'),

(3, 'Programming Competition',
 'A programming competition for students interested in software development.',
 '2026-10-20', '13:00:00', 'Computer Laboratory 1',
 'IT Department', '2026-10-14 13:38:08');

-- Generate events 4 to 40

INSERT INTO events
(event_title, description, event_date, event_time, location, organizer)
WITH RECURSIVE numbers AS (
    SELECT 4 AS n
    UNION ALL
    SELECT n + 1 FROM numbers WHERE n < 40
)
SELECT
    CONCAT('University Event ', n),
    CONCAT('This is a sample university event number ', n),
    DATE_ADD('2027-01-01', INTERVAL n DAY),
    MAKETIME(8 + MOD(n, 8), 0, 0),
    ELT(MOD(n, 4) + 1,
        'University Auditorium',
        'Computer Laboratory 1',
        'University Gymnasium',
        'College Building'),
    ELT(MOD(n, 3) + 1,
        'IT Department',
        'Student Affairs Office',
        'College of Sciences')
FROM numbers;

-- =====================================
-- 3. ORIGINAL ANNOUNCEMENTS
-- =====================================

INSERT INTO announcements
(announcement_id, title, content, announcement_date, event_id)
VALUES
(1, 'IT Students Seminar 2026',
 'Registration is now open for the IT Students Seminar 2026. All IT students are encouraged to participate.',
 '2026-10-14 13:38:08', 1),

(2, 'Intramurals 2026 Registration',
 'Students may now register for the upcoming Intramurals 2026.',
 '2026-10-14 13:38:08', 2),

(3, 'Programming Competition',
 'The IT Department will conduct a programming competition. Interested students may register before the deadline.',
 '2026-10-14 13:38:08', 3);

-- Generate announcements 4 to 40

INSERT INTO announcements
(title, content, event_id)
WITH RECURSIVE numbers AS (
    SELECT 4 AS n
    UNION ALL
    SELECT n + 1 FROM numbers WHERE n < 40
)
SELECT
    CONCAT('Announcement ', n),
    CONCAT('This is the official announcement for University Event ', n,
           '. Students are encouraged to participate.'),
    n
FROM numbers;

-- =====================================
-- 4. REGISTRATIONS
-- =====================================

-- Original registration

INSERT INTO registrations
(registration_id, student_id, event_id, registration_date, status)
VALUES
(1, 1, 1, '2026-10-14 13:38:08', 'Registered');

-- Generate the remaining registrations

INSERT INTO registrations
(student_id, event_id, status)
SELECT
    s.student_id,
    MOD(s.student_id - 1, 40) + 1,
    CASE
        WHEN MOD(s.student_id, 5) = 0
        THEN 'Cancelled'
        ELSE 'Registered'
    END
FROM students s
WHERE NOT EXISTS (
    SELECT 1
    FROM registrations r
    WHERE r.student_id = s.student_id
    AND r.event_id = MOD(s.student_id - 1, 40) + 1
);

-- =====================================
-- 5. EVENT FEEDBACK
-- =====================================

INSERT INTO event_feedback
(student_id, event_id, rating, comments)
SELECT
    student_id,
    event_id,
    MOD(student_id, 5) + 1,
    CONCAT('Sample feedback from student ', student_id)
FROM registrations
WHERE status = 'Registered'
ORDER BY registration_id
LIMIT 40;
