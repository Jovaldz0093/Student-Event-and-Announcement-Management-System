
USE student_event_announcement;

-- =====================================
-- 1. MULTI-TABLE JOIN
-- =====================================

SELECT
    s.student_number,
    CONCAT(s.first_name, ' ', s.last_name) AS student_name,
    e.event_title,
    e.event_date,
    r.status
FROM registrations r
JOIN students s ON r.student_id = s.student_id
JOIN events e ON r.event_id = e.event_id;

-- =====================================
-- 2. GROUP BY AND HAVING
-- =====================================

SELECT
    e.event_title,
    COUNT(r.registration_id) AS total_students
FROM events e
JOIN registrations r ON e.event_id = r.event_id
WHERE r.status = 'Registered'
GROUP BY e.event_id, e.event_title
HAVING COUNT(r.registration_id) >= 2;

-- =====================================
-- 3. SUBQUERY
-- =====================================

SELECT *
FROM students
WHERE student_id IN (
    SELECT student_id
    FROM registrations
);

-- =====================================
-- 4. TRANSACTION
-- =====================================

START TRANSACTION;

INSERT INTO events
(event_title, description, event_date, event_time, location, organizer)
VALUES
('Database Transaction Demo',
 'Demonstration of SQL transactions.',
 '2027-06-15', '09:00:00',
 'Computer Laboratory 1', 'IT Department');

SET @new_event_id = LAST_INSERT_ID();

INSERT INTO announcements
(title, content, event_id)
VALUES
('Transaction Demo Announcement',
 'This announcement is connected to the newly created event.',
 @new_event_id);

COMMIT;

-- =====================================
-- 5. CREATE VIEW
-- =====================================

CREATE OR REPLACE VIEW event_announcement_view AS
SELECT
    a.announcement_id,
    a.title AS announcement_title,
    a.content,
    e.event_title,
    e.event_date,
    e.event_time,
    e.location
FROM announcements a
LEFT JOIN events e ON a.event_id = e.event_id;

-- Test the view

SELECT * FROM event_announcement_view;

-- =====================================
-- 6. CONSTRAINT TEST
-- =====================================

-- This statement is intentionally invalid.
-- Expected: CHECK constraint violation.

INSERT INTO event_feedback
(student_id, event_id, rating, comments)
VALUES
(5, 5, 6, 'Testing invalid rating');
