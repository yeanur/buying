<?php
// MySQL Database Configuration for PHP Hosting
// Replace these values with your cPanel MySQL Database credentials

$db_host = "localhost";
$db_user = "your_cpanel_db_user";
$db_pass = "your_cpanel_db_password";
$db_name = "your_cpanel_db_name";

$conn = new mysqli($db_host, $db_user, $db_pass, $db_name);

if ($conn->connect_error) {
    die(json_encode(["error" => "Database Connection Failed: " . $conn->connect_error]));
}

$conn->set_charset("utf8mb4");
?>
