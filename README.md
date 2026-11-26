# Student Event and Announcement Management System

## Project Description
The Student Event and Announcement Management System is a full-stack database project designed to manage student records, university events, announcements, event registrations, and student feedback.

## Tech Stack & Database
- **Database:** MySQL (`student_event_announcement` on `127.0.0.1:3306`)
- **Backend:** PHP (`mysqli` prepared statements and exception handling)
- **Frontend:** HTML, CSS, and vanilla JavaScript

## Database Tables
1. **students** – Stores student profiles (`student_id`, `student_number`, `first_name`, `last_name`, `email`, `course`, `year_level`).
2. **events** – Stores university event details (`event_id`, `event_title`, `description`, `event_date`, `event_time`, `location`, `organizer`, `created_at`).
3. **announcements** – Stores announcements (`announcement_id`, `title`, `content`, `announcement_date`, `event_id`).
4. **registrations** – Tracks student event registrations (`registration_id`, `student_id`, `event_id`, `registration_date`, `status`).
5. **event_feedback** – Stores student ratings and comments (`feedback_id`, `student_id`, `event_id`, `rating`, `comments`, `feedback_date`).

## Database Features & Business Rules
- Primary keys (`AUTO_INCREMENT`) and foreign keys with `ON DELETE` / `ON UPDATE` rules
- Composite foreign key linking `event_feedback(student_id, event_id)` to `registrations(student_id, event_id)`
- Unique constraints on `students.student_number`, `students.email`, `registrations(student_id, event_id)`, and `event_feedback(student_id, event_id)`
- `CHECK` constraint enforcing `rating BETWEEN 1 AND 5` on `event_feedback`
- Required SQL demonstrations: multi-table `JOIN`, `GROUP BY` with `HAVING`, subquery, transaction (`START TRANSACTION` / `COMMIT`), database view (`event_announcement_view`), and constraint violation test

## Project Structure
- `database/database.sql` – Creates the `student_event_announcement` database, tables, keys, and constraints.
- `database/sample_data.sql` – Populates sample records across all tables.
- `database/required_queries.sql` – Contains the required SQL queries, view, transaction, and constraint test.
- `backend/` – PHP endpoints (`db.php`, `add_*.php`, `get_*.php`, `get_dashboard.php`, `update_record.php`, `delete_record.php`).
- `frontend/` – Web pages (`index.html`, `students.html`, `events.html`, `announcements.html`, `registrations.html`, `feedback.html`), `style.css`, and `script.js`.

## Table Relationships
1. **Students → Registrations:** One student can register for multiple events (`students.student_id` → `registrations.student_id`).
2. **Events → Registrations:** One event can have multiple student registrations (`events.event_id` → `registrations.event_id`).
3. **Events → Announcements:** One event can have multiple announcements, while an announcement may optionally have `event_id` set to `NULL` (`events.event_id` → `announcements.event_id`).
4. **Registrations → Event Feedback:** Feedback is tied to a student's registration for an event (`registrations(student_id, event_id)` → `event_feedback(student_id, event_id)`).

## How to Set Up and Run the Project

### 1. Database Setup
1. Start your MySQL server (e.g., MySQL Server / XAMPP / MySQL Workbench).
2. Run `database/database.sql` to create `student_event_announcement` and its tables.
3. Run `database/sample_data.sql` once on a fresh database to insert sample records.
4. Run queries from `database/required_queries.sql` to test joins, aggregates, subqueries, transactions, views, and constraints.

> **Note:** Run `database.sql` and `sample_data.sql` on a clean/empty database, and avoid re-running `sample_data.sql` repeatedly without resetting the tables first.

### 2. Backend & Frontend Setup
1. Place the project folder inside your local web server root (for example, `htdocs/student-event-system` in XAMPP) or serve it via PHP's built-in server.
2. Check `backend/db.php` and update `$host`, `$port`, `$username`, `$password`, and `$database` if your local MySQL credentials differ.
3. Open `frontend/index.html` through your web server URL (`http://localhost/...`) so `../backend/*.php` requests execute properly.

## Current Status
Core database schema, seed data, required SQL queries, PHP backend CRUD/validation endpoints, and HTML/JS frontend pages are implemented and ready for testing, documentation packaging, and video demonstration.