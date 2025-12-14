# MediCare+ Doctor Appointment System

A premium "Glassmorphism" styled doctor appointment booking system allowing patients to book appointments and doctors/admins to manage them.


## 🚀 Features

-   Modern UI/UX: Built with React.js using a Glassmorphism design system.
-   Appointment Booking: Smooth 3-step booking process.
-   Doctor Management: Dynamic listing of doctors from the database.
-   Form Validation: Prevents double bookings for the same time slot.
-   Admin Dashboard: Secured PHP portal for doctors to view appointments.
-   Responsive: Fully responsive design for Mobile and Desktop.

## 🛠️ Tech Stack

-   Frontend: React.js, Vite, Bootstrap, CSS3 (Glassmorphism)
-   Backend: PHP (PDO)
-   Database: MySQL

## 📦 Installation

### 1. Database Setup
1.  Import the `backend/database.sql` file into your MySQL database (e.g., using phpMyAdmin).
    -   Create a database named `appointment_system`.
    -   Import the SQL file.

### 2. Backend Config
1.  Navigate to `backend/config/`.
2.  Rename `db_connect.example.php` to `db_connect.php`.
3.  Edit the file and add your database credentials:
    ```php
    $username = 'root';
    $password = ''; // Your password
    ```

### 3. Frontend Setup
1.  Navigate to the `frontend` folder.
2.  Install dependencies:
    ```bash
    cd frontend
    npm install
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```

## 🔒 Admin Access
The admin dashboard is hidden for security.
-   URL: `Yourlocalhosturl`
-   Default Credentials:
    -   Username: `admin`
    -   Password: `admin123`

## 📂 Project Structure
```
Appoimentbookingsystem/
├── backend/            # PHP API & Scripts
│   ├── api/            # API Endpoints
│   ├── config/         # DB Connection
│   └── admin/          # Secured Dashboard
├── frontend/           # React Application
│   ├── src/
│   │   ├── components/ # Reusable UI
│   │   └── pages/      # Route Pages
└── README.md
```

## 🤝 Contribution
Feel free to fork this project and submit pull requests.
