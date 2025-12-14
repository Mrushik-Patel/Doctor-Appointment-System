import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
    const location = useLocation();

    return (
        <Navbar expand="lg" className="navbar-custom sticky-top py-3">
            <Container>
                <Navbar.Brand as={Link} to="/" className="fw-bold fs-4 text-primary">
                    Medi<span className="text-dark">Care</span>+
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="mx-auto">
                        <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'active text-primary' : ''}>Home</Nav.Link>
                        <Nav.Link as={Link} to="/doctors" className={location.pathname === '/doctors' ? 'active text-primary' : ''}>Find Doctors</Nav.Link>
                    </Nav>
                    <div className="d-flex gap-2">
                        <Link to="/doctors">
                            <Button className="btn-primary-custom">Book Appointment</Button>
                        </Link>
                    </div>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Header;
