import React from 'react';
import { motion } from 'framer-motion';
import { 
    CalendarCheck, Users, Clock, CheckCircle2, 
    TrendingUp, ExternalLink 
} from 'lucide-react';
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, 
    Tooltip, ResponsiveContainer, Cell 
} from 'recharts';
import useLocalStorage from '../../hooks/useLocalStorage';

const data = [
    { name: 'Mon', count: 12 },
    { name: 'Tue', count: 18 },
    { name: 'Wed', count: 15 },
    { name: 'Thu', count: 20 },
    { name: 'Fri', count: 22 },
    { name: 'Sat', count: 14 }
];

const StatCard = ({ title, value, icon: Icon, color, trend }) => (
    <div style={{ 
        backgroundColor: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', 
        boxShadow: 'var(--shadow-sm)', border: '1px solid #f1f5f9', flex: '1 1 230px' 
    }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
            <div style={{ backgroundColor: `${color}15`, padding: '1rem', borderRadius: 'var(--radius-md)', color: color }}>
                <Icon size={24} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#10b981', fontSize: '0.85rem', fontWeight: 600 }}>
                <TrendingUp size={14} />
                {trend}
            </div>
        </div>
        <h4 style={{ fontSize: '0.9rem', opacity: 0.5, textTransform: 'uppercase', letterSpacing: '0.05rem', marginBottom: '0.5rem' }}>{title}</h4>
        <h2 style={{ fontSize: '2rem', color: 'var(--on-surface)' }}>{value}</h2>
    </div>
);

const Overview = () => {
    const [appointments] = useLocalStorage('appointments', []);
    const today = new Date().toISOString().split('T')[0];
    const todayAppointments = appointments.filter(app => app.date === today);
    const pending = appointments.filter(app => app.status === 'Pending').length;
    const completed = appointments.filter(app => app.status === 'Completed').length;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
                <StatCard title="Today's Appointments" value={todayAppointments.length} icon={CalendarCheck} color="var(--primary)" trend="+12%" />
                <StatCard title="Total Patients" value={new Set(appointments.map(a => a.phone)).size} icon={Users} color="#8b5cf6" trend="+5%" />
                <StatCard title="Pending Appointments" value={pending} icon={Clock} color="#f59e0b" trend="-2%" />
                <StatCard title="Completed" value={completed} icon={CheckCircle2} color="#10b981" trend="+8%" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2.5rem' }}>
                {/* Weekly Activity Chart */}
                <div style={{ backgroundColor: 'white', padding: '2.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', border: '1px solid #f1f5f9' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                        <h3 style={{ fontSize: '1.4rem' }}>Weekly Appointments</h3>
                        <div style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
                            View Detailed Reports <ExternalLink size={14} />
                        </div>
                    </div>
                    
                    <div style={{ height: '300px', width: '100%' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} style={{ fontSize: '0.8rem', opacity: 0.5 }} />
                                <YAxis axisLine={false} tickLine={false} style={{ fontSize: '0.8rem', opacity: 0.5 }} />
                                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                <Bar dataKey="count" radius={[4, 4, 0, 0]} barSize={40}>
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.count >= 20 ? 'var(--primary)' : 'var(--primary-light)'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Today's Schedule */}
                <div style={{ backgroundColor: 'white', padding: '2.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', border: '1px solid #f1f5f9' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                        <h3 style={{ fontSize: '1.4rem' }}>Today's Upcoming</h3>
                        <div style={{ fontSize: '0.85rem', opacity: 0.5 }}>{new Date().toDateString()}</div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {todayAppointments.length === 0 ? (
                            <div style={{ padding: '4rem', textAlign: 'center', opacity: 0.4 }}>
                                <CalendarCheck size={48} strokeWidth={1} style={{ margin: '0 auto 1rem' }} />
                                <p>No appointments scheduled for today.</p>
                            </div>
                        ) : (
                            todayAppointments.map(app => (
                                <div key={app.id} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1rem', border: '1px solid #f8fafc', borderRadius: 'var(--radius-md)' }}>
                                    <div style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)', textAlign: 'center', minWidth: '80px' }}>
                                        <h4 style={{ color: 'var(--primary)', fontSize: '1.1rem' }}>{app.time.split(' ')[0]}</h4>
                                        <p style={{ fontSize: '0.7rem', opacity: 0.6 }}>{app.time.split(' ')[1]}</p>
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <h4 style={{ fontSize: '1.05rem', color: 'var(--on-surface)' }}>{app.name}</h4>
                                        <p style={{ fontSize: '0.85rem', opacity: 0.6 }}>{app.service}</p>
                                    </div>
                                    <div style={{ padding: '0.5rem 1rem', borderRadius: '20px', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 700 }}>
                                        Confirmed
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Overview;
