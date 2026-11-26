<?php
include "db.php";

if ($_SERVER["REQUEST_METHOD"] != "POST") {
    exit("Please submit the announcement form.");
}

$title = trim($_POST['announcementTitle'] ?? '');
$content = trim($_POST['announcementContent'] ?? '');
$dateInput = trim($_POST['announcementDate'] ?? '');
$rawEventId = trim($_POST['eventId'] ?? '');

if ($title === '' || $content === '' || $dateInput === '') {
    exit("Please complete all required announcement fields.");
}

$dateObj = DateTime::createFromFormat('Y-m-d', $dateInput);
if (!$dateObj || $dateObj->format('Y-m-d') !== $dateInput) {
    exit("Please enter a valid announcement date (YYYY-MM-DD).");
}
$announcementDate = $dateInput . " 00:00:00";

$eventId = null;
if ($rawEventId !== '') {
    if (!filter_var($rawEventId, FILTER_VALIDATE_INT) || (int)$rawEventId < 1) {
        exit("Related Event ID must be a positive whole number.");
    }
    $eventId = (int)$rawEventId;
}

try {
    $sql = "INSERT INTO announcements
            (title, content, announcement_date, event_id)
            VALUES (?, ?, ?, ?)";

    $stmt = $conn->prepare($sql);
    $stmt->bind_param("sssi", $title, $content, $announcementDate, $eventId);

    if ($stmt->execute()) {
        echo "Announcement added successfully!";
    }

    $stmt->close();
} catch (mysqli_sql_exception $e) {
    if ($e->getCode() == 1452) {
        echo "Related Event ID does not exist. Leave it blank or enter a valid Event ID.";
    } else {
        echo "Unable to add announcement: " . $e->getMessage();
    }
}

$conn->close();
?>