<?php
// MySQL Database Configuration for PHP Hosting

$db_host = "localhost";
$db_user = "madinahu_kaysaruser"; // Ensure this matches your cPanel MySQL Username (e.g. madinahu_kaysaruser)
$db_pass = "kaysar3131@#";
$db_name = "madinahu_kaysar";     // Exact cPanel Database Name from phpMyAdmin

$conn = new mysqli($db_host, $db_user, $db_pass, $db_name);

if ($conn->connect_error) {
    die(json_encode(["error" => "Database Connection Failed: " . $conn->connect_error]));
}

$conn->set_charset("utf8mb4");
?>
