<?php
include "db.php";

if ($_SERVER["REQUEST_METHOD"] != "POST") {
    exit("Please submit the feedback form.");
}

$studentId = trim($_POST['studentId'] ?? '');
$eventId = trim($_POST['eventId'] ?? '');
$rating = trim($_POST['rating'] ?? '');
$comments = trim($_POST['comments'] ?? '');

if ($studentId === '' || $eventId === '' || $rating === '' || $comments === '') {
    exit("Please complete all required feedback fields.");
}

if (!filter_var($studentId, FILTER_VALIDATE_INT) || (int)$studentId < 1) {
    exit("Please enter a valid positive Student ID.");
}

if (!filter_var($eventId, FILTER_VALIDATE_INT) || (int)$eventId < 1) {
    exit("Please enter a valid positive Event ID.");
}

if (!filter_var($rating, FILTER_VALIDATE_INT) || (int)$rating < 1 || (int)$rating > 5) {
    exit("Rating must be a whole number from 1 to 5.");
}

$studentId = (int)$studentId;
$eventId = (int)$eventId;
$rating = (int)$rating;

try {
    $sql = "INSERT INTO event_feedback
            (student_id, event_id, rating, comments, feedback_date)
            VALUES (?, ?, ?, ?, NOW())";

    $stmt = $conn->prepare($sql);
    $stmt->bind_param("iiis", $studentId, $eventId, $rating, $comments);

    if ($stmt->execute()) {
        echo "Feedback submitted successfully!";
    }

    $stmt->close();
} catch (mysqli_sql_exception $e) {
    if ($e->getCode() == 1062) {
        echo "This student has already submitted feedback for this event.";
    } elseif ($e->getCode() == 1452) {
        echo "This student must be registered for the event first.";
    } elseif ($e->getCode() == 3819) {
        echo "Database constraint error: Rating must be between 1 and 5.";
    } else {
        echo "Unable to submit feedback: " . $e->getMessage();
    }
}

$conn->close();
?>