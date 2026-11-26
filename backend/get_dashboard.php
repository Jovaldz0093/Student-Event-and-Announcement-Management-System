
<?php
include "db.php";

$sql = "
    SELECT
        (SELECT COUNT(*) FROM students) AS total_students,
        (SELECT COUNT(*) FROM events) AS total_events,
        (SELECT COUNT(*) FROM registrations) AS total_registrations,
        (SELECT COUNT(*) FROM event_feedback) AS total_feedback
";

$result = $conn->query($sql);
$data = $result->fetch_assoc();

header("Content-Type: application/json");
echo json_encode($data);

$conn->close();
?>

