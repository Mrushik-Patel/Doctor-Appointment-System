import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Spinner, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaUserMd, FaStar } from 'react-icons/fa';

const Doctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                // Adjust this URL to your actual backend path
                const response = await axios.get('http://localhost/Appoimentbookingsystem/backend/api/doctors.php');
                if (Array.isArray(response.data)) {
                    setDoctors(response.data);
                } else {
                    // Fallback for demo if API fails/returns weird format
                    setDoctors([]);
                }
            } catch (err) {
                console.error("Failed to fetch doctors:", err);
                setError("Could not load doctors. Please ensure the backend is running.");
            } finally {
                setLoading(false);
            }
        };

        fetchDoctors();
    }, []);

    if (loading) return (
        <div className="d-flex justify-content-center align-items-center min-vh-50" style={{ height: '50vh' }}>
            <Spinner animation="border" variant="primary" />
        </div>
    );

    return (
        <div className="py-5 bg-light">
            <Container>
                <div className="text-center mb-5">
                    <h2 className="fw-bold">Meet Our Specialists</h2>
                    <p className="text-muted">Highly qualified doctors ready to help you.</p>
                </div>

                {error && <Alert variant="danger">{error}</Alert>}

                <Row className="g-4">
                    {doctors.map((doctor) => (
                        <Col md={6} lg={4} key={doctor.id}>
                            <Card className="glass-card h-100 border-0 overflow-hidden">
                                <div className="position-relative" style={{ height: '250px' }}>
                                    <img
                                        src={doctor.image_url || 'https://via.placeholder.com/400x300?text=Doctor+Image'}
                                        className="w-100 h-100 object-fit-cover"
                                        alt={doctor.name}
                                    />
                                    <div className="position-absolute top-0 end-0 m-3">
                                        <span className="badge bg-white text-dark shadow-sm px-3 py-2 rounded-pill">
                                            <FaStar className="text-warning me-1 mb-1" /> 4.9
                                        </span>
                                    </div>
                                </div>
                                <Card.Body className="p-4">
                                    <div className="mb-2">
                                        <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3">
                                            {doctor.specialization}
                                        </span>
                                    </div>
                                    <Card.Title className="fw-bold h5 mb-2">{doctor.name}</Card.Title>
                                    <Card.Text className="text-muted small mb-4 line-clamp-2">
                                        {doctor.description || 'Experienced specialist dedicated to patient care.'}
                                    </Card.Text>
                                    <div className="d-flex justify-content-between align-items-center mt-auto">
                                        <div>
                                            <small className="text-muted d-block">Consultation Fee</small>
                                            <span className="fw-bold text-primary h5 mb-0">${doctor.price}</span>
                                        </div>
                                        <Link to={`/book/${doctor.id}`}>
                                            <Button className="btn-outline-custom btn-sm">Book Name</Button>
                                        </Link>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                    {doctors.length === 0 && !error && (
                        <div className="text-center w-100">
                            <p>No doctors found in the database.</p>
                        </div>
                    )}
                </Row>
            </Container>
        </div>
    );
};

export default Doctors;
