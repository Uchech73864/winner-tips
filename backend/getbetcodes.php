<?php
// getbetcodes.php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

// 1️⃣ Connect to database
$servername = "localhost";
$username = "root";
$password = "";
$database = "winnertip_db"; // ✅ make sure this matches your database name

$conn = new mysqli($servername, $username, $password, $database);

// 2️⃣ Check connection
if ($conn->connect_error) {
    die(json_encode(["error" => "Database connection failed: " . $conn->connect_error]));
}

// 3️⃣ Fetch bet codes
$sql = "SELECT * FROM betcodes ORDER BY created_at DESC";
$result = $conn->query($sql);

$betCodes = [];

if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $betCodes[] = $row;
    }
}

// 4️⃣ Return as JSON
echo json_encode($betCodes);

$conn->close();
?>
