<?php
// Database connection file for WinnerTips

$host = "localhost";
$username = "root";
$password = "";
$database = "winnertip_db"; // Make sure this matches the database name in phpMyAdmin

// Create connection
$conn = new mysqli($host, $username, $password, $database);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
