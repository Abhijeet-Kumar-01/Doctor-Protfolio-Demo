import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Mail, Phone, Calendar, Clock, MoreVertical, Trash2, CheckCircle, XCircle } from 'lucide-react';
import useLocalStorage from '../../hooks/useLocalStorage';

const Appointments = () => {
    const [appointments, setAppointments] = useLocalStorage('appointments', []);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [dateFilter, setDateFilter] = useState('');

    const updateStatus = (id, newStatus) => {
        const updated = appointments.map(app => 
            app.id === id ? { ...app, status: newStatus } : app
        );
        setAppointments(updated);
    };

    const deleteAppointment = (id) => {
        if (window.confirm('Are you sure you want to delete this appointment?')) {
            setAppointments(appointments.filter(app => app.id !== id));
        }
    };

    const filteredAppointments = appointments.filter(app => {
        const matchesSearch = app.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             app.phone.includes(searchTerm);
        const matchesStatus = statusFilter === 'All' || app.status === statusFilter;
        const matchesDate = !dateFilter || app.date === dateFilter;
        return matchesSearch && matchesStatus && matchesDate;
    });

    const getStatusColor = (status) => {
        switch(status) {
            case 'Confirmed': return '#0ea5e9';
            case 'Completed': return '#10b981';
            case 'Cancelled': return '#ef4444';
            default: return '#f59e0b'; // Pending
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1 style={{ fontSize: '2rem' }}>Appointment Management</h1>
                <p style={{ opacity: 0.5 }}>Total Records: {filteredAppointments.length}</p>
            </div>

            {/* Filters Bar */}
            <div style={{ 
                backgroundColor: 'white', padding: '1.5rem', borderRadius: 'var(--radius-lg)', 
                boxShadow: 'var(--shadow-sm)', border: '1px solid #f1f5f9', 
                display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center' 
            }}>
                <div style={{ flex: 1, position: 'relative' }}>
                    <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }} />
                    <input 
                        type="text" 
                        placeholder="Search patient or phone..." 
                        style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', border: '1px solid #f1f5f9', borderRadius: 'var(--radius-md)', outline: 'none' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <select 
                        style={{ padding: '1rem', border: '1px solid #f1f5f9', borderRadius: 'var(--radius-md)', minWidth: '150px' }}
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="All">All Status</option>
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                    </select>

                    <input 
                        type="date" 
                        style={{ padding: '1rem', border: '1px solid #f1f5f9', borderRadius: 'var(--radius-md)' }}
                        value={dateFilter}
                        onChange={(e) => setDateFilter(e.target.value)}
                    />
                </div>
            </div>

            {/* Table Container */}
            <div style={{ 
                backgroundColor: 'white', borderRadius: 'var(--radius-lg)', 
                boxShadow: 'var(--shadow-sm)', border: '1px solid #f1f5f9', overflow: 'hidden' 
            }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ backgroundColor: '#f8fafc', color: 'var(--on-surface-variant)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05rem', fontWeight: 600 }}>
                        <tr>
                            <th style={{ padding: '1.5rem 2rem' }}>Patient Details</th>
                            <th style={{ padding: '1.5rem 2rem' }}>Service</th>
                            <th style={{ padding: '1.5rem 2rem' }}>Experience Date</th>
                            <th style={{ padding: '1.5rem 2rem' }}>Status</th>
                            <th style={{ padding: '1.5rem 2rem' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredAppointments.length === 0 ? (
                            <tr>
                                <td colSpan="5" style={{ padding: '10rem 0', textAlign: 'center', opacity: 0.4 }}>
                                    <h3 style={{ fontSize: '1.5rem' }}>No appointments found.</h3>
                                    <p>Try adjusting your search criteria or filters.</p>
                                </td>
                            </tr>
                        ) : (
                            filteredAppointments.map(app => (
                                <tr key={app.id} style={{ borderBottom: '1px solid #f1f5f9', transition: 'var(--transition)' }}>
                                    <td style={{ padding: '1.5rem 2rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            <div style={{ width: '40px', height: '40px', backgroundColor: 'var(--primary-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontWeight: 700 }}>
                                                {app.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h4 style={{ fontSize: '1rem' }}>{app.name}</h4>
                                                <div style={{ fontSize: '0.8rem', opacity: 0.6, display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.2rem' }}>
                                                    <span>{app.age} Yrs</span> • <span>{app.gender}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1.5rem 2rem' }}>
                                        <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>{app.service}</span>
                                    </td>
                                    <td style={{ padding: '1.5rem 2rem' }}>
                                        <div style={{ fontSize: '0.95rem' }}>{app.date}</div>
                                        <div style={{ fontSize: '0.8rem', opacity: 0.6, display: 'flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.2rem' }}>
                                            <Clock size={12} /> {app.time}
                                        </div>
                                    </td>
                                    <td style={{ padding: '1.5rem 2rem' }}>
                                        <select 
                                            value={app.status || 'Pending'}
                                            onChange={(e) => updateStatus(app.id, e.target.value)}
                                            style={{ 
                                                padding: '0.5rem 1rem', borderRadius: '20px', 
                                                backgroundColor: `${getStatusColor(app.status)}15`, 
                                                color: getStatusColor(app.status), 
                                                border: 'none', fontWeight: 700, fontSize: '0.8rem', outline: 'none', cursor: 'pointer'
                                            }}
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Confirmed">Confirmed</option>
                                            <option value="Completed">Completed</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    </td>
                                    <td style={{ padding: '1.5rem 2rem' }}>
                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            <button 
                                                onClick={() => window.open(`mailto:${app.email}`)}
                                                style={{ color: 'var(--on-surface-variant)', backgroundColor: 'transparent', transition: 'var(--transition)' }}
                                                title="Send Email"
                                            >
                                                <Mail size={18} />
                                            </button>
                                            <button 
                                                onClick={() => window.open(`tel:${app.phone}`)}
                                                style={{ color: 'var(--on-surface-variant)', backgroundColor: 'transparent', transition: 'var(--transition)' }}
                                                title="Call"
                                            >
                                                <Phone size={18} />
                                            </button>
                                            <button 
                                                onClick={() => deleteAppointment(app.id)}
                                                style={{ color: 'var(--error)', backgroundColor: 'transparent', transition: 'var(--transition)' }}
                                                title="Delete"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Appointments;
