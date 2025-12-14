import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Doctors from './pages/Doctors';
import Booking from './pages/Booking';

function App() {
    return (
        <Router>
            <div className="min-vh-100 d-flex flex-column">
                <Header />
                <main className="flex-grow-1">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/doctors" element={<Doctors />} />
                        <Route path="/book/:doctorId" element={<Booking />} />
                        {/* Fallback routes could go here */}
                    </Routes>
                </main>
                <footer className="bg-white py-4 mt-auto border-top">
                    <div className="container text-center text-muted">
                        <small>© 2024 MediCare+. All rights reserved.</small>
                    </div>
                </footer>
            </div>
        </Router>
    );
}

export default App;
