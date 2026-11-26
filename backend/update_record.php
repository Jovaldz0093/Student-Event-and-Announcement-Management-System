<?php
include "db.php";

if ($_SERVER["REQUEST_METHOD"] != "POST") {
    exit("Please submit the update form.");
}

$table = $_POST['table'] ?? '';
$id = $_POST['id'] ?? '';

if (!filter_var($id, FILTER_VALIDATE_INT) || (int)$id < 1) {
    exit("Invalid record ID.");
}

$id = (int)$id;

try {
    if ($table == "students") {
        $studentNumber = trim($_POST['studentNumber'] ?? '');
        $firstName = trim($_POST['firstName'] ?? '');
        $lastName = trim($_POST['lastName'] ?? '');
        $email = trim($_POST['email'] ?? '');
        $course = trim($_POST['course'] ?? '');
        $yearLevel = trim($_POST['yearLevel'] ?? '');

        if ($studentNumber === '' || $firstName === '' || $lastName === '' || $email === '' || $course === '' || $yearLevel === '') {
            exit("Please complete all student fields.");
        }
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            exit("Please enter a valid email address.");
        }
        if (!filter_var($yearLevel, FILTER_VALIDATE_INT) || (int)$yearLevel < 1 || (int)$yearLevel > 6) {
            exit("Year level must be between 1 and 6.");
        }
        $yearLevel = (int)$yearLevel;

        $sql = "UPDATE students
                SET student_number = ?,
                    first_name = ?,
                    last_name = ?,
                    email = ?,
                    course = ?,
                    year_level = ?
                WHERE student_id = ?";

        $stmt = $conn->prepare($sql);
        $stmt->bind_param("sssssii", $studentNumber, $firstName, $lastName, $email, $course, $yearLevel, $id);

    } elseif ($table == "events") {
        $title = trim($_POST['eventTitle'] ?? '');
        $description = trim($_POST['description'] ?? '');
        $date = trim($_POST['eventDate'] ?? '');
        $time = trim($_POST['eventTime'] ?? '');
        $location = trim($_POST['location'] ?? '');
        $organizer = trim($_POST['organizer'] ?? '');

        if ($title === '' || $date === '' || $time === '' || $location === '' || $organizer === '') {
            exit("Please complete all required event fields.");
        }

        $sql = "UPDATE events
                SET event_title = ?,
                    description = ?,
                    event_date = ?,
                    event_time = ?,
                    location = ?,
                    organizer = ?
                WHERE event_id = ?";

        $stmt = $conn->prepare($sql);
        $stmt->bind_param("ssssssi", $title, $description, $date, $time, $location, $organizer, $id);

    } elseif ($table == "announcements") {
        $title = trim($_POST['announcementTitle'] ?? '');
        $content = trim($_POST['announcementContent'] ?? '');
        $dateInput = trim($_POST['announcementDate'] ?? '');
        $rawEventId = trim($_POST['eventId'] ?? '');

        if ($title === '' || $content === '' || $dateInput === '') {
            exit("Please complete all required announcement fields.");
        }

        $dateObj = DateTime::createFromFormat('Y-m-d', $dateInput);
        if (!$dateObj || $dateObj->format('Y-m-d') !== $dateInput) {
            $dateObj = DateTime::createFromFormat('Y-m-d H:i:s', $dateInput);
            if (!$dateObj) {
                exit("Please enter a valid announcement date.");
            }
            $announcementDate = $dateInput;
        } else {
            $announcementDate = $dateInput . " 00:00:00";
        }

        $eventId = null;
        if ($rawEventId !== '') {
            if (!filter_var($rawEventId, FILTER_VALIDATE_INT) || (int)$rawEventId < 1) {
                exit("Related Event ID must be a positive whole number.");
            }
            $eventId = (int)$rawEventId;
        }

        $stmt = $conn->prepare(
            "UPDATE announcements
             SET title = ?,
                 content = ?,
                 announcement_date = ?,
                 event_id = ?
             WHERE announcement_id = ?"
        );
        $stmt->bind_param("sssii", $title, $content, $announcementDate, $eventId, $id);

    } elseif ($table == "registrations") {
        $studentId = trim($_POST['studentId'] ?? '');
        $eventId = trim($_POST['eventId'] ?? '');
        $status = trim($_POST['status'] ?? '');

        if (!filter_var($studentId, FILTER_VALIDATE_INT) || (int)$studentId < 1 ||
            !filter_var($eventId, FILTER_VALIDATE_INT) || (int)$eventId < 1) {
            exit("Student ID and Event ID must be valid positive whole numbers.");
        }
        if (!in_array($status, ["Registered", "Cancelled"], true)) {
            exit("Status must be Registered or Cancelled.");
        }

        $studentId = (int)$studentId;
        $eventId = (int)$eventId;

        $stmt = $conn->prepare(
            "UPDATE registrations
             SET student_id = ?,
                 event_id = ?,
                 status = ?
             WHERE registration_id = ?"
        );
        $stmt->bind_param("iisi", $studentId, $eventId, $status, $id);

    } elseif ($table == "event_feedback") {
        $studentId = trim($_POST['studentId'] ?? '');
        $eventId = trim($_POST['eventId'] ?? '');
        $rating = trim($_POST['rating'] ?? '');
        $comments = trim($_POST['comments'] ?? '');

        if (!filter_var($studentId, FILTER_VALIDATE_INT) || (int)$studentId < 1 ||
            !filter_var($eventId, FILTER_VALIDATE_INT) || (int)$eventId < 1) {
            exit("Student ID and Event ID must be valid positive whole numbers.");
        }
        if (!filter_var($rating, FILTER_VALIDATE_INT) || (int)$rating < 1 || (int)$rating > 5) {
            exit("Rating must be a whole number from 1 to 5.");
        }
        if ($comments === '') {
            exit("Please enter feedback comments.");
        }

        $studentId = (int)$studentId;
        $eventId = (int)$eventId;
        $rating = (int)$rating;

        $stmt = $conn->prepare(
            "UPDATE event_feedback
             SET student_id = ?,
                 event_id = ?,
                 rating = ?,
                 comments = ?
             WHERE feedback_id = ?"
        );
        $stmt->bind_param("iiisi", $studentId, $eventId, $rating, $comments, $id);

    } else {
        exit("Invalid table specified.");
    }

    if ($stmt->execute()) {
        echo "Record updated successfully!";
    }

    $stmt->close();
} catch (mysqli_sql_exception $e) {
    if ($e->getCode() == 1062) {
        echo "Duplicate record conflict: this entry already exists.";
    } elseif ($e->getCode() == 1452) {
        echo "Referenced record does not exist (check Student ID, Event ID, or registration status).";
    } elseif ($e->getCode() == 3819) {
        echo "Database constraint failed: check allowed values (such as rating 1 to 5).";
    } else {
        echo "Error updating record: " . $e->getMessage();
    }
}

$conn->close();
?>