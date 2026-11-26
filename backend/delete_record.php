
<?php
include "db.php";

if ($_SERVER["REQUEST_METHOD"] != "POST") {
    exit("Please submit the delete request.");
}

$table = $_POST['table'] ?? '';
$id = $_POST['id'] ?? '';

$allowedTables = [
    "students" => "student_id",
    "events" => "event_id",
    "announcements" => "announcement_id",
    "registrations" => "registration_id",
    "event_feedback" => "feedback_id"
];

if (!isset($allowedTables[$table]) ||
    !is_numeric($id) ||
    (int)$id < 1) {
    exit("Invalid request.");
}

$column = $allowedTables[$table];
$id = (int)$id;

try {

    $sql = "DELETE FROM `$table` WHERE `$column` = ?";

    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $id);

    if ($stmt->execute()) {
        echo "Record deleted successfully!";
    }

    $stmt->close();

} catch (mysqli_sql_exception $e) {
    echo "Error deleting record: " . $e->getMessage();
}

$conn->close();
?>
