<?php
require_once '../config/db_connect.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $stmt = $conn->prepare("SELECT * FROM doctors");
    $stmt->execute();
    $doctors = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($doctors);
} else {
    http_response_code(405);
    echo json_encode(["message" => "Method not allowed"]);
}
