<?php
include "db.php";

if ($_SERVER["REQUEST_METHOD"] != "POST") {
    exit("Please submit the registration form.");
}

$studentId = trim($_POST['studentId'] ?? '');
$eventId = trim($_POST['eventId'] ?? '');

if ($studentId === '' || $eventId === '') {
    exit("Please enter both Student ID and Event ID.");
}

if (!filter_var($studentId, FILTER_VALIDATE_INT) || (int)$studentId < 1) {
    exit("Please enter a valid positive Student ID.");
}

if (!filter_var($eventId, FILTER_VALIDATE_INT) || (int)$eventId < 1) {
    exit("Please enter a valid positive Event ID.");
}

$studentId = (int)$studentId;
$eventId = (int)$eventId;

try {
    $sql = "INSERT INTO registrations
            (student_id, event_id, registration_date, status)
            VALUES (?, ?, NOW(), 'Registered')";

    $stmt = $conn->prepare($sql);
    $stmt->bind_param("ii", $studentId, $eventId);

    if ($stmt->execute()) {
        echo "Registration added successfully!";
    }

    $stmt->close();
} catch (mysqli_sql_exception $e) {
    if ($e->getCode() == 1062) {
        echo "This student is already registered for this event.";
    } elseif ($e->getCode() == 1452) {
        echo "Invalid Student ID or Event ID. Make sure both records exist.";
    } else {
        echo "Unable to save registration: " . $e->getMessage();
    }
}

$conn->close();
?>