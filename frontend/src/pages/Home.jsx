import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaUserMd, FaCalendarCheck, FaHospital } from 'react-icons/fa';

const Home = () => {
    return (
        <div className="animate-fade-in">
            {/* Hero Section */}
            <section className="hero-section">
                <Container>
                    <Row className="align-items-center">
                        <Col lg={6} className="mb-5 mb-lg-0">
                            <h1 className="hero-title mb-4">
                                Premium Healthcare <br />
                                <span className="text-primary">at Your Fingertips</span>
                            </h1>
                            <p className="lead text-secondary mb-5" style={{ maxWidth: '500px' }}>
                                Experience the future of medical care. Book appointments with top specialists seamlessly and get the care you deserve.
                            </p>
                            <div className="d-flex gap-3">
                                <Link to="/doctors">
                                    <Button className="btn-primary-custom btn-lg">Find a Doctor</Button>
                                </Link>
                                <Button variant="outline-primary" className="btn-outline-custom btn-lg">Learn More</Button>
                            </div>

                            <div className="mt-5 d-flex gap-5">
                                <div>
                                    <h3 className="fw-bold mb-0">50+</h3>
                                    <small className="text-muted">Specialists</small>
                                </div>
                                <div>
                                    <h3 className="fw-bold mb-0">10k+</h3>
                                    <small className="text-muted">Patients</small>
                                </div>
                                <div>
                                    <h3 className="fw-bold mb-0">4.9</h3>
                                    <small className="text-muted">Rating</small>
                                </div>
                            </div>
                        </Col>
                        <Col lg={6} className="position-relative">
                            <div className="position-relative z-1">
                                <img
                                    src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1964&auto=format&fit=crop"
                                    className="img-fluid rounded-4 shadow-lg"
                                    alt="Doctor"
                                />
                                <Card className="glass-card position-absolute bottom-0 start-0 m-4 p-3 border-0" style={{ maxWidth: '200px' }}>
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="bg-success rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                                            <FaCalendarCheck className="text-white" />
                                        </div>
                                        <div>
                                            <p className="mb-0 fw-bold small">Instant Booking</p>
                                            <small className="text-success">Confirmed</small>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                            {/* Decorative blobs */}
                            <div className="position-absolute top-0 end-0 bg-primary opacity-10 rounded-circle blur-3xl" style={{ width: '300px', height: '300px', filter: 'blur(80px)', zIndex: 0 }}></div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Features Section */}
            <section className="py-5">
                <Container className="py-5">
                    <Row className="justify-content-center text-center mb-5">
                        <Col lg={6}>
                            <h2 className="fw-bold mb-3">Why Choose Us?</h2>
                            <p className="text-muted">We provide the best medical services for you and your family.</p>
                        </Col>
                    </Row>
                    <Row className="g-4">
                        {[
                            { icon: FaUserMd, title: 'Expert Doctors', desc: 'Consult with top-rated specialists in various fields.' },
                            { icon: FaCalendarCheck, title: 'Easy Booking', desc: 'Book appointments instantly with our user-friendly platform.' },
                            { icon: FaHospital, title: 'Modern Facilities', desc: 'Access to state-of-the-art medical equipment and clinics.' }
                        ].map((feature, idx) => (
                            <Col md={4} key={idx}>
                                <Card className="glass-card h-100 p-4 border-0 text-center">
                                    <Card.Body>
                                        <div className="mb-4 d-inline-block p-3 rounded-circle bg-light text-primary">
                                            <feature.icon size={30} />
                                        </div>
                                        <h4 className="fw-bold mb-3">{feature.title}</h4>
                                        <p className="text-muted">{feature.desc}</p>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>
        </div>
    );
};

export default Home;
