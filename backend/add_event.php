<?php
include "db.php";

$title = $_POST['eventTitle'];
$description = $_POST['description'];
$date = $_POST['eventDate'];
$time = $_POST['eventTime'];
$location = $_POST['location'];
$organizer = $_POST['organizer'];

$sql = "INSERT INTO events
(event_title, description, event_date, event_time, location, organizer)
VALUES (?, ?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);
$stmt->bind_param("ssssss", $title, $description, $date, $time, $location, $organizer);

if ($stmt->execute()) {
    echo "Event added successfully!";
} else {
    echo "Error: " . $stmt->error;
}

$stmt->close();
$conn->close();
?>