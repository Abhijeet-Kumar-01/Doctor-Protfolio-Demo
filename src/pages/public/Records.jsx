import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, ClipboardList, Pill, Calendar, Phone, Mail } from 'lucide-react';
import useLocalStorage from '../../hooks/useLocalStorage';

const Records = () => {
    const [appointments] = useLocalStorage('appointments', []);
    const [prescriptions] = useLocalStorage('prescriptions', []);
    const [search, setSearch] = useState('');
    const [foundPatient, setFoundPatient] = useState(null);
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = (e) => {
        e.preventDefault();
        setHasSearched(true);
        if (!search) return;

        // Find patient by phone or email in appointments
        const patientAppointments = appointments.filter(app => 
            app.phone === search || app.email.toLowerCase() === search.toLowerCase()
        );

        if (patientAppointments.length > 0) {
            const latest = patientAppointments[patientAppointments.length - 1];
            const patientData = {
                name: latest.name,
                age: latest.age,
                gender: latest.gender,
                phone: latest.phone,
                email: latest.email,
                history: patientAppointments.sort((a, b) => new Date(b.date) - new Date(a.date)),
                prescriptions: prescriptions.filter(p => p.phone === latest.phone || p.email.toLowerCase() === latest.email.toLowerCase())
            };
            setFoundPatient(patientData);
        } else {
            setFoundPatient(null);
        }
    };

    return (
        <section className="records-page" style={{ padding: 'var(--spacing-xxl) 2rem', backgroundColor: 'var(--background)', minHeight: '90vh' }}>
            <div className="container" style={{ maxWidth: '900px', margin: '0 auto' }}>
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Patient Portal</h1>
                    <p style={{ opacity: 0.7 }}>Search your medical records, appointment history, and prescriptions.</p>
                </div>

                <div style={{ maxWidth: '600px', margin: '0 auto 4rem' }}>
                    <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem', backgroundColor: 'white', padding: '0.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
                        <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', padding: '0 1rem' }}>
                            <Search size={20} color="var(--on-surface-variant)" />
                            <input 
                                type="text"
                                placeholder="Enter Phone Number or Email"
                                style={{ flex: 1, border: 'none', padding: '1rem', outline: 'none', fontSize: '1.1rem' }}
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                        <button 
                            type="submit"
                            style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '1rem 2.5rem', borderRadius: 'var(--radius-md)', fontWeight: 600 }}
                        >
                            Search
                        </button>
                    </form>
                </div>

                <AnimatePresence>
                    {!foundPatient && hasSearched && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', padding: '4rem', opacity: 0.6 }}>
                            <h3>No records found for "{search}"</h3>
                            <p>Please check the details or contact the clinic if you believe this is an error.</p>
                        </motion.div>
                    )}

                    {foundPatient && (
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}
                        >
                            {/* Profile Card */}
                            <div style={{ backgroundColor: 'white', padding: '3rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', gridColumn: '1 / -1' }}>
                                    <div style={{ backgroundColor: 'var(--primary-light)', padding: '1.5rem', borderRadius: '50%', color: 'var(--primary)' }}>
                                        <User size={32} />
                                    </div>
                                    <div>
                                        <h2 style={{ fontSize: '2.5rem' }}>{foundPatient.name}</h2>
                                        <div style={{ display: 'flex', gap: '1.5rem', opacity: 0.7 }}>
                                            <span>{foundPatient.age} Years</span>
                                            <span>•</span>
                                            <span>{foundPatient.gender}</span>
                                        </div>
                                    </div>
                                </div>
                                
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                    <Phone size={18} color="var(--primary)" />
                                    <span>{foundPatient.phone}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                    <Mail size={18} color="var(--primary)" />
                                    <span>{foundPatient.email}</span>
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
                                {/* Appointment History */}
                                <div style={{ backgroundColor: 'white', padding: '2.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)' }}>
                                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '2rem', borderBottom: '1px solid #f0f0f0', paddingBottom: '1rem' }}>
                                        <ClipboardList size={22} color="var(--primary)" />
                                        Appointment History
                                    </h3>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                        {foundPatient.history.map(app => (
                                            <div key={app.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1.5rem', borderBottom: '1px solid #f9f9f9' }}>
                                                <div>
                                                    <h4 style={{ color: 'var(--primary)' }}>{app.service}</h4>
                                                    <div style={{ fontSize: '0.9rem', opacity: 0.7, display: 'flex', gap: '1rem', marginTop: '0.3rem' }}>
                                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Calendar size={14} /> {app.date}</span>
                                                        <span>{app.time}</span>
                                                    </div>
                                                </div>
                                                <div style={{ backgroundColor: app.status === 'Completed' ? '#e6fffb' : '#fff7e6', color: app.status === 'Completed' ? '#006d75' : '#d46b08', padding: '0.4rem 1rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600 }}>
                                                    {app.status}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Prescriptions */}
                                <div style={{ backgroundColor: 'white', padding: '2.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)' }}>
                                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '2rem', borderBottom: '1px solid #f0f0f0', paddingBottom: '1rem' }}>
                                        <Pill size={22} color="var(--primary)" />
                                        Prescriptions & Notes
                                    </h3>
                                    {foundPatient.prescriptions.length === 0 ? (
                                        <p style={{ opacity: 0.5, fontStyle: 'italic', padding: '2rem', textAlign: 'center' }}>No clinical notes available yet.</p>
                                    ) : (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                            {foundPatient.prescriptions.map(p => (
                                                <div key={p.id} style={{ padding: '1.5rem', backgroundColor: 'var(--surface-alt)', borderRadius: 'var(--radius-md)' }}>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                                        <span style={{ fontWeight: 700 }}>{p.date}</span>
                                                        <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{p.diagnosis}</span>
                                                    </div>
                                                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                                                        {p.medicines.map((med, i) => (
                                                            <li key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                                                                <span>{med.name}</span>
                                                                <span style={{ opacity: 0.7 }}>{med.dosage} ({med.frequency}, {med.duration})</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Records;
