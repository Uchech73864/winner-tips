<?php
include "connect.php";

$id = $_POST['id'];
$plan_name = $_POST['plan_name'];
$odds = $_POST['odds'];
$price = $_POST['price'];
$code = $_POST['code'];

if(!$id || !$plan_name || !$odds || !$price || !$code){
  echo "Please fill all fields";
  exit;
}

$sql = "UPDATE betcodes SET plan_name='$plan_name', odds='$odds', price='$price', code='$code' WHERE id='$id'";
if ($conn->query($sql) === TRUE) {
  echo "Bet code updated successfully!";
} else {
  echo "Error updating: " . $conn->error;
}
?>
