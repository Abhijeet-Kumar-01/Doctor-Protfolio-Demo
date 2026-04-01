import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Lock, User, AlertCircle, ArrowLeft } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [error, setError] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();
        if (password === 'admin123') {
            localStorage.setItem('isDoctorAuthenticated', 'true');
            navigate('/admin');
        } else {
            setError(true);
            setPassword('');
        }
    };

    return (
        <section className="login-page" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--surface-alt)' }}>
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ 
                    width: '100%', maxWidth: '400px', backgroundColor: 'white', padding: '3rem', 
                    borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)' 
                }}
            >
                <button 
                  onClick={() => navigate('/')} 
                  style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--on-surface-variant)', fontSize: '0.9rem', marginBottom: '2rem', padding: '0', backgroundColor: 'transparent' }}
                >
                    <ArrowLeft size={16} /> Back to Public Site
                </button>

                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <div style={{ backgroundColor: 'var(--primary-light)', width: '64px', height: '64px', margin: '0 auto 1.5rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                        <Lock size={32} />
                    </div>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Doctor Login</h2>
                    <p style={{ opacity: 0.7 }}>Secure access for Dr. Alisha Singh</p>
                </div>

                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid var(--border)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                        <User size={20} color="var(--on-surface-variant)" />
                        <input 
                            readOnly 
                            type="text" 
                            value="admin@tealdental.com" 
                            style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: '1rem', color: 'var(--on-surface-variant)' }} 
                        />
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', border: error ? '1px solid var(--error)' : '1px solid var(--border)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                        <Lock size={20} color="var(--on-surface-variant)" />
                        <input 
                            required 
                            autoFocus
                            type="password" 
                            placeholder="Enter Password (admin123)" 
                            style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: '1rem' }}
                            value={password}
                            onChange={(e) => { setPassword(e.target.value); setError(false); }}
                        />
                    </div>

                    {error && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--error)', fontSize: '0.9rem' }}>
                            <AlertCircle size={16} />
                            <span>Invalid credentials. Try 'admin123'.</span>
                        </div>
                    )}

                    <button 
                        type="submit"
                        style={{ 
                            backgroundColor: 'var(--primary)', color: 'white', padding: '1.2rem', 
                            borderRadius: 'var(--radius-md)', fontWeight: 700, fontSize: '1.1rem', marginTop: '1rem',
                            boxShadow: 'var(--shadow-md)'
                        }}
                    >
                        Sign In
                    </button>
                    <p style={{ textAlign: 'center', fontSize: '0.8rem', opacity: 0.5, marginTop: '1.5rem' }}>
                        Authorized users only. This session is monitored.
                    </p>
                </form>
            </motion.div>
        </section>
    );
};

export default Login;
