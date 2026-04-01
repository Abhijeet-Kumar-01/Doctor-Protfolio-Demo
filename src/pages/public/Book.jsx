import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, CheckCircle, ChevronLeft, Send } from 'lucide-react';
import useLocalStorage from '../../hooks/useLocalStorage';

const timeSlots = [
  '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', 
  '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM'
];

const Book = () => {
    const navigate = useNavigate();
    const [appointments, setAppointments] = useLocalStorage('appointments', []);
    const [isSuccess, setIsSuccess] = useState(false);

    const [form, setForm] = useState({
        name: '', age: '', gender: 'Male', phone: '', email: '', 
        service: 'General Checkup', date: new Date().toISOString().split('T')[0], 
        time: '', notes: ''
    });

    const isSlotBooked = (date, time) => {
        return appointments.some(app => app.date === date && app.time === time);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.time) return alert('Please select a time slot.');

        const newAppointment = {
            id: Date.now().toString(),
            ...form,
            status: 'Pending',
            createdAt: new Date().toISOString()
        };

        setAppointments([...appointments, newAppointment]);
        setIsSuccess(true);
        window.scrollTo(0, 0);
    };

    return (
        <section className="booking-page" style={{ padding: 'var(--spacing-xxl) 2rem', backgroundColor: 'var(--background)', minHeight: '90vh' }}>
            <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <AnimatePresence>
                    {isSuccess ? (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            style={{ 
                                textAlign: 'center', padding: '4rem 2rem', 
                                backgroundColor: 'white', borderRadius: 'var(--radius-lg)', 
                                boxShadow: 'var(--shadow-lg)' 
                            }}
                        >
                            <div style={{ color: 'var(--primary)', marginBottom: '2rem' }}>
                                <CheckCircle size={80} strokeWidth={1} style={{ margin: '0 auto' }} />
                            </div>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Success!</h2>
                            <p style={{ fontSize: '1.2rem', marginBottom: '3rem', opacity: 0.8 }}>Your appointment has been booked. We will contact you shortly to confirm.</p>
                            <button 
                                onClick={() => navigate('/')}
                                style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '1rem 3rem', borderRadius: 'var(--radius-md)', fontWeight: 600 }}
                            >
                                Back to Home
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
                                <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Book Your Visit</h1>
                                <p style={{ opacity: 0.7 }}>Fill in the details below to schedule your appointment at Teal Dental Care.</p>
                            </div>

                            <form onSubmit={handleSubmit} style={{ backgroundColor: 'white', padding: '3rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                                    <div className="form-group">
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Full Name</label>
                                        <input 
                                            required 
                                            type="text" 
                                            placeholder="Patient's Full Name" 
                                            style={{ width: '100%', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}
                                            value={form.name}
                                            onChange={(e) => setForm({...form, name: e.target.value})}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Age</label>
                                        <input 
                                            required 
                                            type="number" 
                                            placeholder="Years" 
                                            style={{ width: '100%', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}
                                            value={form.age}
                                            onChange={(e) => setForm({...form, age: e.target.value})}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Gender</label>
                                        <select 
                                            style={{ width: '100%', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}
                                            value={form.gender}
                                            onChange={(e) => setForm({...form, gender: e.target.value})}
                                        >
                                            <option>Male</option>
                                            <option>Female</option>
                                            <option>Other</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Phone Number</label>
                                        <input 
                                            required 
                                            type="tel" 
                                            placeholder="91XXXXXXXX" 
                                            style={{ width: '100%', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}
                                            value={form.phone}
                                            onChange={(e) => setForm({...form, phone: e.target.value})}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Email Address</label>
                                        <input 
                                            required 
                                            type="email" 
                                            placeholder="patient@example.com" 
                                            style={{ width: '100%', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}
                                            value={form.email}
                                            onChange={(e) => setForm({...form, email: e.target.value})}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Select Service</label>
                                        <select 
                                            style={{ width: '100%', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}
                                            value={form.service}
                                            onChange={(e) => setForm({...form, service: e.target.value})}
                                        >
                                            <option>General Checkup</option>
                                            <option>Teeth Cleaning</option>
                                            <option>Teeth Whitening</option>
                                            <option>Root Canal</option>
                                            <option>Braces / Orthodontics</option>
                                            <option>Dental Implants</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group" style={{ marginBottom: '2rem' }}>
                                    <label style={{ display: 'block', marginBottom: '1rem', fontWeight: 600 }}>
                                        <Calendar size={18} style={{ verticalAlign: 'middle', marginRight: '0.5rem' }} /> 
                                        Select Date
                                    </label>
                                    <input 
                                        required 
                                        type="date" 
                                        min={new Date().toISOString().split('T')[0]}
                                        style={{ width: '100%', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}
                                        value={form.date}
                                        onChange={(e) => setForm({...form, date: e.target.value, time: ''})}
                                    />
                                </div>

                                <div className="form-group" style={{ marginBottom: '2rem' }}>
                                    <label style={{ display: 'block', marginBottom: '1rem', fontWeight: 600 }}>
                                        <Clock size={18} style={{ verticalAlign: 'middle', marginRight: '0.5rem' }} /> 
                                        Choose preferred Time Slot
                                    </label>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '1rem' }}>
                                        {timeSlots.map(slot => {
                                            const booked = isSlotBooked(form.date, slot);
                                            const selected = form.time === slot;
                                            return (
                                                <div 
                                                    key={slot}
                                                    onClick={() => !booked && setForm({...form, time: slot})}
                                                    style={{ 
                                                        padding: '0.8rem', 
                                                        textAlign: 'center', 
                                                        borderRadius: 'var(--radius-md)', 
                                                        cursor: booked ? 'not-allowed' : 'pointer',
                                                        border: selected ? '2px solid var(--primary)' : '1px solid var(--border)',
                                                        backgroundColor: booked ? '#f0f0f0' : (selected ? 'var(--primary-light)' : 'transparent'),
                                                        opacity: booked ? 0.5 : 1,
                                                        color: selected ? 'var(--primary-dark)' : 'inherit',
                                                        fontWeight: selected ? 700 : 400,
                                                        transition: 'var(--transition)'
                                                    }}
                                                >
                                                    {slot}
                                                    {booked && <span style={{ display: 'block', fontSize: '0.7rem', opacity: 0.6 }}>Booked</span>}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div className="form-group" style={{ marginBottom: '3rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Notes / Symptoms (Optional)</label>
                                    <textarea 
                                        rows="4" 
                                        placeholder="Briefly describe your concern..." 
                                        style={{ width: '100%', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', fontFamily: 'inherit' }}
                                        value={form.notes}
                                        onChange={(e) => setForm({...form, notes: e.target.value})}
                                    />
                                </div>

                                <button 
                                    className="bg-teal"
                                    type="submit" 
                                    style={{ 
                                        width: '100%', 
                                        padding: '1.2rem', 
                                        borderRadius: 'var(--radius-md)', 
                                        fontWeight: 700, 
                                        fontSize: '1.1rem',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        gap: '1rem'
                                    }}
                                >
                                    <Send size={18} />
                                    Confirm Appointment
                                </button>
                            </form>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Book;
