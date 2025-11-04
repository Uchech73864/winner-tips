<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "winner_tips";

// Connect to the database
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}

// Fetch all bet codes
$sql = "SELECT * FROM bet_codes ORDER BY id DESC";
$result = $conn->query($sql);

$codes = [];

if ($result->num_rows > 0) {
  while ($row = $result->fetch_assoc()) {
    $codes[] = $row;
  }
}

header('Content-Type: application/json');
echo json_encode($codes);

$conn->close();
?>
