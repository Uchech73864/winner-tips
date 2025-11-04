<?php
include "connect.php";

$id = $_POST['id'];

if(!$id){
  echo "Invalid ID";
  exit;
}

$sql = "DELETE FROM betcodes WHERE id='$id'";
if ($conn->query($sql) === TRUE) {
  echo "Bet code deleted successfully!";
} else {
  echo "Error deleting: " . $conn->error;
}
?>
