import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pill, User, Search, Plus, Trash2, Save, CheckCircle } from 'lucide-react';
import useLocalStorage from '../../hooks/useLocalStorage';

const Prescriptions = () => {
    const [appointments] = useLocalStorage('appointments', []);
    const [prescriptions, setPrescriptions] = useLocalStorage('prescriptions', []);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedPatient, setSelectedPatient] = useState(null);
    const [isSuccess, setIsSuccess] = useState(false);

    const [form, setForm] = useState({
        diagnosis: '',
        date: new Date().toISOString().split('T')[0],
        medicines: [{ name: '', dosage: '', frequency: 'Once daily', duration: '5 days' }]
    });

    const uniquePatients = Array.from(new Set(appointments.map(a => a.phone))).map(phone => {
        const patientData = appointments.find(a => a.phone === phone);
        return { name: patientData.name, phone: patientData.phone, email: patientData.email };
    }).filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.phone.includes(searchTerm));

    const addMedicine = () => {
        setForm({ ...form, medicines: [...form.medicines, { name: '', dosage: '', frequency: 'Once daily', duration: '5 days' }] });
    };

    const removeMedicine = (index) => {
        setForm({ ...form, medicines: form.medicines.filter((_, i) => i !== index) });
    };

    const handleMedicineChange = (index, field, value) => {
        const updated = form.medicines.map((med, i) => i === index ? { ...med, [field]: value } : med);
        setForm({ ...form, medicines: updated });
    };

    const handleSave = (e) => {
        e.preventDefault();
        if (!selectedPatient) return alert('Please select a patient first.');
        
        const newRecord = {
            id: Date.now().toString(),
            phone: selectedPatient.phone,
            email: selectedPatient.email,
            ...form
        };

        setPrescriptions([...prescriptions, newRecord]);
        setIsSuccess(true);
        setTimeout(() => {
            setIsSuccess(false);
            setForm({
                diagnosis: '',
                date: new Date().toISOString().split('T')[0],
                medicines: [{ name: '', dosage: '', frequency: 'Once daily', duration: '5 days' }]
            });
            setSelectedPatient(null);
            setSearchTerm('');
        }, 2000);
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2rem' }}>Prescriptions & Medical Notes</h1>
                <p style={{ opacity: 0.5 }}>Create and share medical reports directly with patients.</p>
            </div>

            <AnimatePresence>
                {isSuccess && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                        style={{ backgroundColor: 'var(--success)', color: 'white', padding: '1.5rem', borderRadius: 'var(--radius-lg)', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: 600 }}
                    >
                        <CheckCircle size={24} /> Prescription saved and synchronized with patient portal.
                    </motion.div>
                )}
            </AnimatePresence>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {/* Patient Search/Select */}
                <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', border: '1px solid #f1f5f9' }}>
                    <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}><User size={20} /> Patient Selection</h3>
                    
                    {!selectedPatient ? (
                        <div style={{ position: 'relative' }}>
                            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '1.2rem', opacity: 0.4 }} />
                            <input 
                                type="text" 
                                placeholder="Search by name or phone..." 
                                style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', border: '1px solid #f1f5f9', borderRadius: 'var(--radius-md)', outline: 'none' }}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            {searchTerm && uniquePatients.length > 0 && (
                                <div style={{ position: 'absolute', width: '100%', top: '100%', backgroundColor: 'white', boxShadow: 'var(--shadow-md)', borderRadius: '0 0 var(--radius-md) var(--radius-md)', zIndex: 10, maxHeight: '200px', overflowY: 'auto', border: '1px solid #f1f5f9' }}>
                                    {uniquePatients.map(p => (
                                        <div key={p.phone} onClick={() => setSelectedPatient(p)} style={{ padding: '1rem', borderBottom: '1px solid #f8fafc', cursor: 'pointer', hover: { backgroundColor: '#f1f5f9' } }}>
                                            <h4 style={{ fontSize: '0.95rem' }}>{p.name}</h4>
                                            <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>{p.phone} • {p.email}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ) : (
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.2rem', backgroundColor: 'var(--primary-light)', borderRadius: 'var(--radius-md)', border: '1px solid var(--primary)' }}>
                            <div>
                                <h4 style={{ color: 'var(--primary-dark)', fontSize: '1.1rem' }}>{selectedPatient.name}</h4>
                                <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>{selectedPatient.phone} • {selectedPatient.email}</p>
                            </div>
                            <button type="button" onClick={() => setSelectedPatient(null)} style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--error)', backgroundColor: 'transparent' }}>Change Patient</button>
                        </div>
                    )}
                </div>

                {/* Clinical Notes */}
                <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', border: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}><Pill size={20} /> Clinical Details & Prescription</h3>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 200px', gap: '1.5rem' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>Diagnosis / Reason for Visit</label>
                            <input 
                                required type="text" placeholder="e.g. Tooth Decay, Routine Cleaning" 
                                style={{ width: '100%', padding: '1rem', border: '1px solid #f1f5f9', borderRadius: 'var(--radius-md)', outline: 'none' }}
                                value={form.diagnosis}
                                onChange={(e) => setForm({ ...form, diagnosis: e.target.value })}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>Visit Date</label>
                            <input 
                                required type="date"
                                style={{ width: '100%', padding: '1rem', border: '1px solid #f1f5f9', borderRadius: 'var(--radius-md)', outline: 'none' }}
                                value={form.date}
                                onChange={(e) => setForm({ ...form, date: e.target.value })}
                            />
                        </div>
                    </div>

                    <div style={{ marginTop: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>Medicine Items</label>
                            <button type="button" onClick={addMedicine} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary)', fontWeight: 600, backgroundColor: 'transparent', fontSize: '0.85rem' }}>
                                <Plus size={16} /> Add Medicine
                            </button>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {form.medicines.map((med, index) => (
                                <div key={index} style={{ display: 'grid', gridTemplateColumns: '1fr 120px 150px 120px 40px', gap: '1rem', alignItems: 'flex-end', backgroundColor: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                                    <div>
                                        <label style={{ fontSize: '0.75rem', opacity: 0.5 }}>Medicine Name</label>
                                        <input 
                                            required type="text" placeholder="Paracetamol"
                                            style={{ width: '100%', border: 'none', borderBottom: '1px solid #e2e8f0', background: 'transparent', padding: '0.5rem 0', outline: 'none' }}
                                            value={med.name}
                                            onChange={(e) => handleMedicineChange(index, 'name', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: '0.75rem', opacity: 0.5 }}>Dosage</label>
                                        <input 
                                            required type="text" placeholder="500mg"
                                            style={{ width: '100%', border: 'none', borderBottom: '1px solid #e2e8f0', background: 'transparent', padding: '0.5rem 0', outline: 'none' }}
                                            value={med.dosage}
                                            onChange={(e) => handleMedicineChange(index, 'dosage', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: '0.75rem', opacity: 0.5 }}>Frequency</label>
                                        <select 
                                            style={{ width: '100%', border: 'none', borderBottom: '1px solid #e2e8f0', background: 'transparent', padding: '0.5rem 0', outline: 'none' }}
                                            value={med.frequency}
                                            onChange={(e) => handleMedicineChange(index, 'frequency', e.target.value)}
                                        >
                                            <option>Once daily</option>
                                            <option>Twice daily</option>
                                            <option>Thrice daily</option>
                                            <option>Every 6 hours</option>
                                            <option>As needed</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label style={{ fontSize: '0.75rem', opacity: 0.5 }}>Duration</label>
                                        <input 
                                            type="text" placeholder="5 days"
                                            style={{ width: '100%', border: 'none', borderBottom: '1px solid #e2e8f0', background: 'transparent', padding: '0.5rem 0', outline: 'none' }}
                                            value={med.duration}
                                            onChange={(e) => handleMedicineChange(index, 'duration', e.target.value)}
                                        />
                                    </div>
                                    <button onClick={() => removeMedicine(index)} type="button" style={{ backgroundColor: 'transparent', color: '#cbd5e1', padding: '0.5rem', marginBottom: '0.2rem' }}>
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button 
                        type="submit" 
                        style={{ 
                            flex: 1, backgroundColor: 'var(--primary)', color: 'white', padding: '1.2rem', 
                            borderRadius: 'var(--radius-md)', fontWeight: 700, fontSize: '1.1rem', 
                            display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.8rem',
                            boxShadow: 'var(--shadow-md)'
                        }}
                    >
                        <Save size={20} /> Save & Process Prescription
                    </button>
                    <button 
                        type="button"
                        onClick={() => setSelectedPatient(null)}
                        style={{ padding: '1.2rem 2.5rem', border: '1px solid #f1f5f9', backgroundColor: 'white', borderRadius: 'var(--radius-md)', fontWeight: 600 }}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Prescriptions;
