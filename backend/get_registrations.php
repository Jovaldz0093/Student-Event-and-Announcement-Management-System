<?php
include "db.php";

$sql = "SELECT * FROM registrations ORDER BY registration_id DESC";
$result = $conn->query($sql);

$registrations = [];

while ($row = $result->fetch_assoc()) {
    $registrations[] = $row;
}

header("Content-Type: application/json");
echo json_encode($registrations);

$conn->close();
?>