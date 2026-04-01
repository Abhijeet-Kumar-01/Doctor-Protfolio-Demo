import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, ClipboardList, Pill, Phone, Mail, MapPin, ExternalLink, Calendar, Plus } from 'lucide-react';
import useLocalStorage from '../../hooks/useLocalStorage';

const Patients = () => {
    const [appointments] = useLocalStorage('appointments', []);
    const [prescriptions] = useLocalStorage('prescriptions', []);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedPatient, setSelectedPatient] = useState(null);

    // Get unique patients based on phone number
    const uniquePatients = Array.from(new Set(appointments.map(a => a.phone))).map(phone => {
        const patientAppointments = appointments.filter(a => a.phone === phone);
        const latest = patientAppointments[patientAppointments.length - 1];
        return {
            name: latest.name,
            phone: latest.phone,
            email: latest.email,
            age: latest.age,
            gender: latest.gender,
            totalVisits: patientAppointments.length,
            lastVisit: latest.date,
            id: phone
        };
    }).filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        p.phone.includes(searchTerm)
    );

    const getPatientDetails = (phone) => {
        const patientAppointments = appointments.filter(a => a.phone === phone);
        const patientPrescriptions = prescriptions.filter(p => p.phone === phone);
        return {
            ...uniquePatients.find(p => p.phone === phone),
            history: patientAppointments.sort((a, b) => new Date(b.date) - new Date(a.date)),
            prescriptions: patientPrescriptions.sort((a, b) => new Date(b.date) - new Date(a.date))
        };
    };

    return (
        <div style={{ display: 'grid', gridTemplateColumns: selectedPatient ? '350px 1fr' : '1fr', gap: '2rem', minHeight: '80vh' }}>
            {/* Sidebar List */}
            <div style={{ backgroundColor: 'white', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', border: '1px solid #f1f5f9', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ padding: '1.5rem', borderBottom: '1px solid #f1f5f9' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>Patient Directory</h3>
                    <div style={{ position: 'relative' }}>
                        <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }} />
                        <input 
                            type="text" 
                            placeholder="Find patient..." 
                            style={{ width: '100%', padding: '0.8rem 1rem 0.8rem 2.8rem', border: '1px solid #f1f5f9', borderRadius: 'var(--radius-md)', outline: 'none', fontSize: '0.9rem' }}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div style={{ flex: 1, overflowY: 'auto' }}>
                    {uniquePatients.length === 0 ? (
                        <div style={{ padding: '4rem 2rem', textAlign: 'center', opacity: 0.4 }}>
                            <User size={32} style={{ margin: '0 auto 1rem' }} />
                            <p>No patients found.</p>
                        </div>
                    ) : (
                        uniquePatients.map(p => (
                            <div 
                                key={p.id}
                                onClick={() => setSelectedPatient(getPatientDetails(p.phone))}
                                style={{ 
                                    padding: '1.2rem 1.5rem', borderBottom: '1px solid #f8fafc', cursor: 'pointer',
                                    backgroundColor: selectedPatient?.phone === p.phone ? 'var(--primary-light)' : 'transparent',
                                    transition: 'var(--transition)'
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <h4 style={{ fontSize: '1rem', color: selectedPatient?.phone === p.phone ? 'var(--primary-dark)' : 'inherit' }}>{p.name}</h4>
                                    <span style={{ fontSize: '0.75rem', opacity: 0.5 }}>{p.lastVisit}</span>
                                </div>
                                <div style={{ fontSize: '0.8rem', opacity: 0.6, marginTop: '0.3rem' }}>{p.phone}</div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Patient Profile View */}
            <AnimatePresence mode="wait">
                {!selectedPatient ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', padding: '10rem', opacity: 0.3 }}>
                        <User size={80} strokeWidth={1} style={{ margin: '0 auto 2rem' }} />
                        <h2>Select a patient to view full medical history.</h2>
                    </motion.div>
                ) : (
                    <motion.div 
                        key={selectedPatient.phone}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
                    >
                        {/* Summary Header */}
                        <div style={{ backgroundColor: 'white', padding: '2.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', border: '1px solid #f1f5f9', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', gridColumn: '1 / -1' }}>
                                <div style={{ width: '80px', height: '80px', backgroundColor: 'var(--primary-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontWeight: 700, fontSize: '2rem' }}>
                                    {selectedPatient.name.charAt(0)}
                                </div>
                                <div>
                                    <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)' }}>{selectedPatient.name}</h2>
                                    <div style={{ display: 'flex', gap: '1.5rem', opacity: 0.6 }}>
                                        <span>{selectedPatient.age} Years</span>
                                        <span>•</span>
                                        <span>{selectedPatient.gender}</span>
                                        <span>•</span>
                                        <span style={{ fontWeight: 600 }}>Total visits: {selectedPatient.totalVisits}</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                <Phone size={18} color="var(--primary)" />
                                <span>{selectedPatient.phone}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                <Mail size={18} color="var(--primary)" />
                                <span style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}>{selectedPatient.email}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                <MapPin size={18} color="var(--primary)" />
                                <span>Noida, Sector 62</span>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
                            {/* Appointment History */}
                            <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', border: '1px solid #f1f5f9' }}>
                                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}><ClipboardList size={20} /> Appointment History</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {selectedPatient.history.map(app => (
                                        <div key={app.id} style={{ padding: '1rem', border: '1px solid #f8fafc', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <div>
                                                <h4 style={{ fontSize: '0.95rem' }}>{app.service}</h4>
                                                <div style={{ fontSize: '0.8rem', opacity: 0.6, marginTop: '0.2rem' }}>{app.date} • {app.time}</div>
                                            </div>
                                            <div style={{ backgroundColor: '#f1f5f9', padding: '0.3rem 0.8rem', borderRadius: '15px', fontSize: '0.75rem', fontWeight: 600 }}>{app.status}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Clinical Prescriptions */}
                            <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', border: '1px solid #f1f5f9' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}><Pill size={20} /> Prescriptions</h3>
                                    <a href="/admin/prescriptions" style={{ color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Plus size={14} /> Add New</a>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                    {selectedPatient.prescriptions.length === 0 ? (
                                        <div style={{ textAlign: 'center', padding: '2rem', opacity: 0.4, border: '1px dashed #f1f5f9', borderRadius: 'var(--radius-md)' }}>No records yet.</div>
                                    ) : (
                                        selectedPatient.prescriptions.map(p => (
                                            <div key={p.id} style={{ padding: '1.2rem', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-md)' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem' }}>
                                                    <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{p.date}</span>
                                                    <span style={{ color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 600 }}>{p.diagnosis}</span>
                                                </div>
                                                <ul style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                                                    {p.medicines.map((med, i) => (
                                                        <li key={i} style={{ fontSize: '0.85rem', opacity: 0.8 }}>{med.name} - {med.dosage}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Patients;
