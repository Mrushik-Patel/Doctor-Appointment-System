<?php
require_once '../config/db_connect.php';

// Debug logging not really needed for GET but consistent
file_put_contents('debug_log.txt', date('Y-m-d H:i:s') . " Method: " . $_SERVER['REQUEST_METHOD'] . " (Get Appointments)\n", FILE_APPEND);

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        $query = "
            SELECT 
                a.id, 
                a.patient_name, 
                a.patient_email, 
                a.patient_phone, 
                a.appointment_date, 
                a.appointment_time, 
                a.status,
                d.name as doctor_name,
                d.specialization
            FROM appointments a
            JOIN doctors d ON a.doctor_id = d.id
            ORDER BY a.appointment_date DESC, a.appointment_time ASC
        ";
        
        $stmt = $conn->prepare($query);
        $stmt->execute();
        $appointments = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        echo json_encode($appointments);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["message" => "Database error: " . $e->getMessage()]);
    }
} else {
    http_response_code(405);
    echo json_encode(["message" => "Method not allowed"]);
}
