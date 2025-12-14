import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Booking = () => {
    const { doctorId } = useParams();
    const navigate = useNavigate();
    const [doctor, setDoctor] = useState(null); // In real app, fetch specific doctor details

    // Form state
    const [formData, setFormData] = useState({
        patient_name: '',
        patient_email: '',
        patient_phone: '',
        appointment_date: '',
        appointment_time: ''
    });

    const [status, setStatus] = useState({ type: '', message: '' });

    useEffect(() => {
        // Quick fetch to get doctor name if needed, or just pass state. 
        // For simplicity, we just use the ID.
    }, [doctorId]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ type: 'info', message: 'Processing booking...' });

        try {
            const payload = {
                doctor_id: doctorId,
                ...formData
            };

            const response = await axios.post('http://localhost/Appoimentbookingsystem/backend/api/book_appointment.php', payload);

            if (response.status === 201) {
                setStatus({ type: 'success', message: 'Appointment booked successfully! We will contact you shortly.' });
                setTimeout(() => navigate('/'), 3000);
            }
        } catch (error) {
            console.error("Booking error:", error);
            setStatus({ type: 'danger', message: 'Failed to book appointment. Please try again.' });
        }
    };

    return (
        <div className="py-5" style={{ background: '#f8fafc' }}>
            <Container>
                <Row className="justify-content-center">
                    <Col md={8} lg={6}>
                        <Card className="glass-card border-0 p-4">
                            <Card.Body>
                                <div className="text-center mb-4">
                                    <h3 className="fw-bold">Book Appointment</h3>
                                    <p className="text-muted">Fill in your details to schedule a visit.</p>
                                </div>

                                {status.message && (
                                    <Alert variant={status.type}>{status.message}</Alert>
                                )}

                                <Form onSubmit={handleSubmit}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Full Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="patient_name"
                                            required
                                            placeholder="John Doe"
                                            value={formData.patient_name}
                                            onChange={handleChange}
                                            className="form-control-lg bg-light border-0"
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Label>Email Address</Form.Label>
                                        <Form.Control
                                            type="email"
                                            name="patient_email"
                                            required
                                            placeholder="john@example.com"
                                            value={formData.patient_email}
                                            onChange={handleChange}
                                            className="form-control-lg bg-light border-0"
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Label>Phone Number</Form.Label>
                                        <Form.Control
                                            type="tel"
                                            name="patient_phone"
                                            required
                                            placeholder="+1 234 567 890"
                                            value={formData.patient_phone}
                                            onChange={handleChange}
                                            className="form-control-lg bg-light border-0"
                                        />
                                    </Form.Group>

                                    <Row>
                                        <Col md={6}>
                                            <Form.Group className="mb-3">
                                                <Form.Label>Date</Form.Label>
                                                <Form.Control
                                                    type="date"
                                                    name="appointment_date"
                                                    required
                                                    value={formData.appointment_date}
                                                    onChange={handleChange}
                                                    className="form-control-lg bg-light border-0"
                                                />
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group className="mb-3">
                                                <Form.Label>Time</Form.Label>
                                                <Form.Control
                                                    type="time"
                                                    name="appointment_time"
                                                    required
                                                    value={formData.appointment_time}
                                                    onChange={handleChange}
                                                    className="form-control-lg bg-light border-0"
                                                />
                                            </Form.Group>
                                        </Col>
                                    </Row>

                                    <div className="d-grid mt-4">
                                        <Button type="submit" className="btn-primary-custom btn-lg">
                                            Confirm Booking
                                        </Button>
                                    </div>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Booking;
