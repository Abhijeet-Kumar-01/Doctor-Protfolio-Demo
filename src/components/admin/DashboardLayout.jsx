import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
    LayoutDashboard, CalendarCheck, UserRound, Pill, PieChart, 
    LogOut, Search, Bell, Settings, Menu
} from 'lucide-react';

const SidebarItem = ({ to, icon: Icon, label }) => (
    <NavLink 
        to={to} 
        end
        style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.2rem 1.5rem', 
            borderRadius: 'var(--radius-md)', textDecoration: 'none', 
            color: isActive ? 'white' : 'var(--on-surface-variant)', 
            backgroundColor: isActive ? 'var(--primary)' : 'transparent',
            transition: 'var(--transition)', fontWeight: isActive ? 600 : 400
        })}
    >
        <Icon size={20} />
        <span>{label}</span>
    </NavLink>
);

const DashboardLayout = ({ children }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        localStorage.removeItem('isDoctorAuthenticated');
        navigate('/login');
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
            {/* Sidebar */}
            <aside style={{ 
                width: '280px', backgroundColor: 'white', borderRight: '1px solid var(--border)', 
                display: 'flex', flexDirection: 'column', padding: '2rem 1.5rem', 
                position: 'fixed', height: '100vh', zIndex: 100 
            }}>
                <div style={{ marginBottom: '3rem', paddingLeft: '1.5rem' }}>
                    <span style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--primary)' }}>TEAL</span>
                    <span style={{ fontSize: '1.3rem', fontWeight: 400, fontFamily: 'var(--font-body)', color: 'var(--on-surface-variant)' }}>Portal</span>
                </div>

                <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    <SidebarItem to="/admin" icon={LayoutDashboard} label="Overview" />
                    <SidebarItem to="/admin/appointments" icon={CalendarCheck} label="Appointments" />
                    <SidebarItem to="/admin/patients" icon={UserRound} label="Patient Records" />
                    <SidebarItem to="/admin/prescriptions" icon={Pill} label="Prescriptions" />
                    <SidebarItem to="/admin/analytics" icon={PieChart} label="Analytics" />
                </nav>

                <div style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
                    <button 
                        onClick={handleLogout}
                        style={{ 
                            display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.2rem 1.5rem', 
                            color: 'var(--error)', width: '100%', borderRadius: 'var(--radius-md)', 
                            backgroundColor: 'transparent', transition: 'var(--transition)', fontWeight: 600 
                        }}
                    >
                        <LogOut size={20} /> Logout
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main style={{ marginLeft: '280px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                {/* Topbar */}
                <header style={{ 
                    height: '80px', backgroundColor: 'white', borderBottom: '1px solid var(--border)', 
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                    padding: '0 3rem', sticky: 'top', zIndex: 90 
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flex: 1 }}>
                        <div style={{ position: 'relative', maxWidth: '400px', width: '100%' }}>
                            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }} />
                            <input 
                                type="text" 
                                placeholder="Search everything..." 
                                style={{ 
                                    width: '100%', padding: '0.8rem 1rem 0.8rem 3rem', border: '1px solid #f1f5f9', 
                                    borderRadius: 'var(--radius-lg)', backgroundColor: '#f8fafc', outline: 'none' 
                                }} 
                            />
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                        <button style={{ backgroundColor: 'transparent', color: 'var(--on-surface-variant)', position: 'relative' }}>
                            <Bell size={22} />
                            <span style={{ position: 'absolute', top: 0, right: 0, width: '8px', height: '8px', backgroundColor: 'var(--error)', borderRadius: '50%', border: '2px solid white' }}></span>
                        </button>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '1px solid #f1f5f9', paddingLeft: '2rem' }}>
                            <div style={{ textAlign: 'right' }}>
                                <h4 style={{ fontSize: '0.95rem', color: 'var(--on-surface)' }}>Dr. Alisha Singh</h4>
                                <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>Senior Dentist</p>
                            </div>
                            <img src="/images/doctor.png" alt="Profile" style={{ width: '45px', height: '45px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--primary-light)' }} />
                        </div>
                    </div>
                </header>

                {/* Dashboard Content Area */}
                <div style={{ padding: '3rem', overflowY: 'auto' }}>
                    {children}
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
