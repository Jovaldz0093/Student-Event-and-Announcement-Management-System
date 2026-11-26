<?php
include "db.php";

$sql = "SELECT * FROM event_feedback ORDER BY feedback_id DESC";
$result = $conn->query($sql);

$feedbacks = [];

while ($row = $result->fetch_assoc()) {
    $feedbacks[] = $row;
}

header("Content-Type: application/json");
echo json_encode($feedbacks);

$conn->close();
?>