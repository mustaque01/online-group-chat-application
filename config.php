<?php
// Database configuration
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "your chat app";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Set charset to utf8 for proper character encoding
$conn->set_charset("utf8");
?>