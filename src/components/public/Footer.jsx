import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe, Share2, ExternalLink } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer" style={{ backgroundColor: 'var(--surface-alt)', color: 'var(--on-surface-variant)', padding: 'var(--spacing-xxl) 0 40px', borderTop: '1px solid var(--border)' }}>
            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '4rem', padding: '0 2rem' }}>
                <div style={{ flex: '1 1 300px' }}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <span style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--primary)' }}>TEAL</span>
                        <span style={{ fontSize: '1.5rem', fontWeight: 400, fontFamily: 'var(--font-body)', color: 'var(--on-surface-variant)' }}>Dental Care</span>
                    </div>
                    <p style={{ maxWidth: '300px', marginBottom: '1.5rem' }}>Providing world-class dental services with a gentle touch and premium clinical standards.</p>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <Globe size={20} style={{ cursor: 'pointer' }} />
                        <Mail size={20} style={{ cursor: 'pointer' }} />
                        <Phone size={20} style={{ cursor: 'pointer' }} />
                    </div>
                </div>

                <div style={{ flex: '1 1 200px' }}>
                    <h4 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', fontFamily: 'var(--font-heading)', color: 'var(--on-surface)' }}>Quick Links</h4>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/#services">Services</Link></li>
                        <li><Link to="/records">Find Records</Link></li>
                        <li><Link to="/book">Book Appointment</Link></li>
                    </ul>
                </div>

                <div style={{ flex: '1 1 250px' }}>
                    <h4 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', fontFamily: 'var(--font-heading)', color: 'var(--on-surface)' }}>Contact Info</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <MapPin size={20} color="var(--primary)" />
                            <span>Sector 62, Noida, UP - 201309</span>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <Phone size={20} color="var(--primary)" />
                            <span>+91 98765 43210</span>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <Mail size={20} color="var(--primary)" />
                            <span>contact@tealdental.com</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="container" style={{ maxWidth: '1200px', margin: '4rem auto 0', padding: '2rem 2rem 0', borderTop: '1px solid var(--border)', textAlign: 'center', opacity: 0.7, fontSize: '0.9rem' }}>
                <p>&copy; {new Date().getFullYear()} Teal Dental Care. All Rights Reserved. | Designed with professional care.</p>
            </div>
        </footer>
    );
};

export default Footer;
