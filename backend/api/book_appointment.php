<?php
require_once '../config/db_connect.php';


// Debug logging
file_put_contents('debug_log.txt', date('Y-m-d H:i:s') . " Method: " . $_SERVER['REQUEST_METHOD'] . " Input: " . file_get_contents("php://input") . "\n", FILE_APPEND);

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"));

    if (
        !isset($data->doctor_id) || 
        !isset($data->patient_name) || 
        !isset($data->patient_email) || 
        !isset($data->appointment_date) ||
        !isset($data->appointment_time)
    ) {
        http_response_code(400);
        echo json_encode(["message" => "Incomplete data"]);
        exit;
    }

    $query = "INSERT INTO appointments (doctor_id, patient_name, patient_email, patient_phone, appointment_date, appointment_time) VALUES (:doctor_id, :patient_name, :patient_email, :patient_phone, :appointment_date, :appointment_time)";
    
    $stmt = $conn->prepare($query);

    $stmt->bindParam(":doctor_id", $data->doctor_id);
    $stmt->bindParam(":patient_name", $data->patient_name);
    $stmt->bindParam(":patient_email", $data->patient_email);
    $stmt->bindParam(":patient_phone", $data->patient_phone);
    $stmt->bindParam(":appointment_date", $data->appointment_date);
    $stmt->bindParam(":appointment_time", $data->appointment_time);

    // Check for double booking
    $check_stmt = $conn->prepare("SELECT COUNT(*) FROM appointments WHERE doctor_id = :doctor_id AND appointment_date = :appointment_date AND appointment_time = :appointment_time");
    $check_stmt->bindParam(":doctor_id", $data->doctor_id);
    $check_stmt->bindParam(":appointment_date", $data->appointment_date);
    $check_stmt->bindParam(":appointment_time", $data->appointment_time);
    $check_stmt->execute();
    
    if ($check_stmt->fetchColumn() > 0) {
        http_response_code(409); // Conflict
        echo json_encode(["message" => "This time slot is already booked. Please choose another time."]);
        exit;
    }

    try {
        if ($stmt->execute()) {
            http_response_code(201);
            echo json_encode(["message" => "Appointment booked successfully"]);
        } else {
            throw new Exception("Execute failed");
        }
    } catch (Exception $e) {
        http_response_code(500);
        $error = $e->getMessage() . " " . print_r($stmt->errorInfo(), true);
        file_put_contents('error_log.txt', $error . "\n", FILE_APPEND);
        echo json_encode(["message" => "Server Error: " . $e->getMessage()]);
    }
} else {
    http_response_code(405);
    echo json_encode(["message" => "Method not allowed"]);

    // Log raw input for debugging
    file_put_contents('debug_log.txt', date('Y-m-d H:i:s') . " Raw Input: " . file_get_contents("php://input") . "\n", FILE_APPEND);
}

