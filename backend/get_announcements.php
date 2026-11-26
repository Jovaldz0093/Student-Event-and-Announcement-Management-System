<?php
include "db.php";

$sql = "SELECT * FROM announcements ORDER BY announcement_id DESC";
$result = $conn->query($sql);

$announcements = [];

while ($row = $result->fetch_assoc()) {
    $announcements[] = $row;
}

header("Content-Type: application/json");
echo json_encode($announcements);
?>