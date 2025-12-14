CREATE DATABASE IF NOT EXISTS appointment_system;
USE appointment_system;

CREATE TABLE IF NOT EXISTS doctors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    specialization VARCHAR(255) NOT NULL,
    description TEXT,
    image_url VARCHAR(255),
    price DECIMAL(10, 2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    doctor_id INT NOT NULL,
    patient_name VARCHAR(255) NOT NULL,
    patient_email VARCHAR(255) NOT NULL,
    patient_phone VARCHAR(20),
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    status ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (doctor_id) REFERENCES doctors(id)
);

-- Seed data
INSERT INTO doctors (name, specialization, description, price, image_url) VALUES 
('Dr. Emily Smith', 'Cardiologist', 'Expert in heart defects and coronary artery disease.', 150.00, 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop'),
('Dr. James Johnson', 'Dermatologist', 'Specialist in skin, hair, and nail conditions.', 100.00, 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop'),
('Dr. Sarah Williams', 'Pediatrician', 'Providing medical care for infants, children, and adolescents.', 120.00, 'https://unsplash.com/photos/woman-standing-under-tree-FVh_yqLR9eA');
