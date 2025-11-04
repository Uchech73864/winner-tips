<?php
include('db_connect.php');

// Get data from the form or request
$plan_name = $_POST['plan_name'] ?? '';
$odds = $_POST['odds'] ?? '';
$price = $_POST['price'] ?? '';
$code = $_POST['code'] ?? '';

if ($plan_name && $odds && $price && $code) {
    $stmt = $conn->prepare("INSERT INTO betcodes (plan_name, odds, price, code, created_at) VALUES (?, ?, ?, ?, NOW())");
    $stmt->bind_param("ssss", $plan_name, $odds, $price, $code);

    if ($stmt->execute()) {
        echo "✅ Bet code added successfully!";
    } else {
        echo "❌ Error adding code: " . $stmt->error;
    }

    $stmt->close();
} else {
    echo "⚠️ Please fill all fields.";
}

$conn->close();
?>
