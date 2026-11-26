
<?php
include "db.php";

// Check if the request is POST
if ($_SERVER["REQUEST_METHOD"] != "POST") {
    exit("Invalid request.");
}

// Get and clean form values
$studentNumber = trim($_POST['studentNumber'] ?? '');
$firstName = trim($_POST['firstName'] ?? '');
$lastName = trim($_POST['lastName'] ?? '');
$email = trim($_POST['email'] ?? '');
$course = trim($_POST['course'] ?? '');
$yearLevel = $_POST['yearLevel'] ?? '';

// Check empty fields
if (
    $studentNumber == '' ||
    $firstName == '' ||
    $lastName == '' ||
    $email == '' ||
    $course == '' ||
    $yearLevel == ''
) {
    exit("Please complete all student fields.");
}

// Validate email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    exit("Please enter a valid email address.");
}

// Validate year level
if (
    !filter_var($yearLevel, FILTER_VALIDATE_INT) ||
    $yearLevel < 1 ||
    $yearLevel > 6
) {
    exit("Year level must be between 1 and 6.");
}

$yearLevel = (int)$yearLevel;

// Insert student
try {

    $sql = "INSERT INTO students
    (student_number, first_name, last_name, email, course, year_level)
    VALUES (?, ?, ?, ?, ?, ?)";

    $stmt = $conn->prepare($sql);

    $stmt->bind_param(
        "sssssi",
        $studentNumber,
        $firstName,
        $lastName,
        $email,
        $course,
        $yearLevel
    );

    if ($stmt->execute()) {
        echo "Student registered successfully!";
    }

    $stmt->close();

} catch (mysqli_sql_exception $e) {

    if ($e->getCode() == 1062) {
        echo "Student number or email already exists.";
    } else {
        echo "Unable to register student. Please try again.";
    }

}

$conn->close();
?>
