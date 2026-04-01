import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Star, Calendar, Clock, MapPin, Award, UserCheck } from 'lucide-react';

const services = [
  { name: 'General Checkup', desc: 'Comprehensive dental exams for maintaining oral health.', price: '₹500 - ₹2,000', icon: CheckCircle2 },
  { name: 'Teeth Cleaning', desc: 'Professional scaling and polishing for a cleaner smile.', price: '₹1,500 - ₹3,500', icon: Star },
  { name: 'Teeth Whitening', desc: 'Advanced bleaching for a brighter, more confident smile.', price: '₹5,000 - ₹12,000', icon: Star },
  { name: 'Root Canal', desc: 'Painless and precise endodontic therapy.', price: '₹4,000 - ₹8,000', icon: CheckCircle2 },
  { name: 'Braces / Orthodontics', desc: 'Perfectly align your teeth with modern braces.', price: '₹25,000 - ₹80,000', icon: Award },
  { name: 'Dental Implants', desc: 'Permanent solution for missing teeth.', price: '₹15,000 - ₹45,000', icon: UserCheck },
];

const testimonials = [
  { name: 'Rohit Sharma', rating: 5, text: 'The best dental experience I have ever had. Painless and professional.' },
  { name: 'Anjali Verma', rating: 5, text: 'Dr. Alisha is very gentle. The clinic is exceptionally clean and peaceful.' },
  { name: 'Samir Gupta', rating: 4, text: 'Efficient service and modern equipment. Highly recommend for implants.' },
  { name: 'Priya Das', rating: 5, text: 'Extremely thorough cleaning. I felt so comfortable during the entire process.' },
];

const Home = () => {
    const navigate = useNavigate();

    return (
        <main className="homepage">
            {/* Hero Section */}
            <section className="hero" style={{ 
                padding: 'var(--spacing-xxl) 2rem', 
                backgroundColor: 'var(--surface)', 
                display: 'flex', 
                flexWrap: 'wrap', 
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: '4rem',
                minHeight: '80vh' 
            }}>
                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{ flex: '1 1 500px', maxWidth: '600px' }}
                >
                    <h5 style={{ color: 'var(--primary)', letterSpacing: '0.1rem', marginBottom: '1rem', fontWeight: 600 }}>WELCOME TO TEAL DENTAL CARE</h5>
                    <h1 style={{ fontSize: '4rem', lineHeight: '1', marginBottom: '1.5rem', color: 'var(--on-surface)' }}>Dr. Alisha Singh</h1>
                    <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-body)', fontWeight: 300, color: 'var(--on-surface-variant)', marginBottom: '2rem' }}>Senior Consultant Dentist & Orthodontist</h2>
                    <p style={{ fontSize: '1.2rem', marginBottom: '2.5rem', opacity: 0.8 }}>Specializing in advanced cosmetic dentistry and restorative care with over 15 years of clinical excellence.</p>
                    
                    <div style={{ display: 'flex', gap: '3rem', marginBottom: '3rem' }}>
                        <div>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--primary)' }}>15+</h3>
                            <p style={{ color: 'var(--on-surface-variant)' }}>Years Experience</p>
                        </div>
                        <div>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--primary)' }}>5K+</h3>
                            <p style={{ color: 'var(--on-surface-variant)' }}>Happy Patients</p>
                        </div>
                    </div>

                    <button 
                        onClick={() => navigate('/book')}
                        style={{ 
                            backgroundColor: 'var(--primary)', 
                            color: 'white', 
                            padding: '1.2rem 2.5rem', 
                            fontSize: '1.1rem', 
                            fontWeight: 600, 
                            borderRadius: 'var(--radius-md)', 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '0.8rem',
                            boxShadow: 'var(--shadow-lg)'
                        }}
                        onMouseOver={(e) => e.target.style.backgroundColor = 'var(--primary-dark)'}
                        onMouseOut={(e) => e.target.style.backgroundColor = 'var(--primary)'}
                    >
                        <Calendar size={20} />
                        Book Your Appointment
                    </button>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    style={{ flex: '1 1 400px', position: 'relative' }}
                >
                    <img 
                        src="/images/doctor.png" 
                        alt="Dr. Alisha Singh" 
                        style={{ width: '100%', maxWidth: '500px', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)', border: '10px solid white' }} 
                    />
                    <div style={{ position: 'absolute', bottom: '-20px', left: '-20px', backgroundColor: 'var(--primary)', color: 'white', padding: '1.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
                        <h4 style={{ color: 'white' }}>Certified Specialist</h4>
                    </div>
                </motion.div>
            </section>

            {/* About Section */}
            <section id="about" style={{ padding: 'var(--spacing-xxl) 2rem', backgroundColor: 'var(--surface-alt)' }}>
                <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>
                        <div style={{ flex: '1 1 400px' }}>
                            <img src="/images/clinic.png" alt="Teal Dental Clinic" style={{ width: '100%', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }} />
                        </div>
                        <div style={{ flex: '1 1 500px' }}>
                            <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Excellence in Dental Care</h2>
                            <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>Dr. Alisha Singh is a highly skilled dental professional with a mission to help patients achieve their best smiles. With degrees from top medical institutions and multiple certifications in advanced orthodontics, she brings a blend of art and science to every treatment.</p>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                                <div>
                                    <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                        <Clock size={18} color="var(--primary)" /> Working Hours
                                    </h4>
                                    <p>Mon - Sat: 9:00 AM - 7:00 PM</p>
                                    <p>Sunday: Closed</p>
                                </div>
                                <div>
                                    <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                        <MapPin size={18} color="var(--primary)" /> Location
                                    </h4>
                                    <p>Sector 62, Noida, NCR</p>
                                    <p>Near Metro Station</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" style={{ padding: 'var(--spacing-xxl) 2rem', backgroundColor: 'var(--surface)' }}>
                <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Our Specialized Services</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto 4rem', opacity: 0.7 }}>From general oral health to advanced cosmetic procedures, we offer a full range of dental services tailored to your needs.</p>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {services.map((service, idx) => (
                            <motion.div 
                                key={idx}
                                whileHover={{ y: -10 }}
                                style={{ 
                                    padding: '2.5rem', 
                                    backgroundColor: 'var(--background)', 
                                    borderRadius: 'var(--radius-lg)', 
                                    textAlign: 'left',
                                    border: '1px solid var(--border)',
                                    transition: 'var(--transition)'
                                }}
                            >
                                <div style={{ backgroundColor: 'white', display: 'inline-flex', padding: '1rem', borderRadius: 'var(--radius-md)', color: 'var(--primary)', marginBottom: '1.5rem' }}>
                                    <service.icon size={24} />
                                </div>
                                <h3 style={{ marginBottom: '1rem' }}>{service.name}</h3>
                                <p style={{ marginBottom: '1.5rem', opacity: 0.8, fontSize: '0.95rem' }}>{service.desc}</p>
                                <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '1.2rem' }}>{service.price}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section style={{ padding: 'var(--spacing-xxl) 2rem', backgroundColor: 'var(--surface-alt)' }}>
                <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '3rem', marginBottom: '4rem' }}>Trusted by Patients</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                        {testimonials.map((t, idx) => (
                            <div key={idx} style={{ padding: '2rem', backgroundColor: 'white', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
                                <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '1rem', color: '#ffc107' }}>
                                    {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="#ffc107" />)}
                                </div>
                                <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', opacity: 0.8 }}>"{t.text}"</p>
                                <h4 style={{ color: 'var(--on-surface)' }}>{t.name}</h4>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;
