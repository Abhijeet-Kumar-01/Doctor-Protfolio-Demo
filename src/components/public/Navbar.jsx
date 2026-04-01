import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Calendar } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/#about' },
    { name: 'Services', path: '/#services' },
    { name: 'My Records', path: '/records' },
  ];

  return (
    <nav className="navbar" style={{ position: 'sticky', top: 0, zIndex: 1000, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', borderBottom: '1px solid var(--border)' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--primary)' }}>TEAL</span>
          <span style={{ fontSize: '1.2rem', fontWeight: 400, fontFamily: 'var(--font-body)', color: 'var(--on-surface-variant)' }}>Dental Care</span>
        </Link>

        {/* Desktop Links */}
        <div className="desktop-links" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              style={{ 
                fontFamily: 'var(--font-body)', 
                fontWeight: 500, 
                color: location.pathname === link.path ? 'var(--primary)' : 'var(--on-surface-variant)',
                transition: 'var(--transition)'
              }}
              onMouseOver={(e) => e.target.style.color = 'var(--primary)'}
              onMouseOut={(e) => e.target.style.color = location.pathname === link.path ? 'var(--primary)' : 'var(--on-surface-variant)'}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/book" className="cta-btn" style={{ 
            backgroundColor: 'var(--primary)', 
            color: 'white', 
            padding: '0.6rem 1.5rem', 
            borderRadius: 'var(--radius-md)', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            fontWeight: 600,
            transition: 'var(--transition)'
          }}>
            <Calendar size={18} />
            Book Now
          </Link>
          <Link to="/login" style={{ fontSize: '0.8rem', color: 'var(--on-surface-variant)', opacity: 0.6 }}>Doctor Login</Link>
        </div>

        {/* Mobile menu toggle here if needed... */}
      </div>
    </nav>
  );
};

export default Navbar;
