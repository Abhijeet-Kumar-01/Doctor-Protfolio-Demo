import React from 'react';
import { motion } from 'framer-motion';
import { 
    TrendingUp, TrendingDown, DollarSign, 
    UserPlus, Activity, PieChart, BarChart2, LineChart 
} from 'lucide-react';
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
    ResponsiveContainer, PieChart as RePieChart, Pie, Cell, 
    LineChart as ReLineChart, Line 
} from 'recharts';
import useLocalStorage from '../../hooks/useLocalStorage';

const weeklyData = [
    { name: 'Mon', count: 12 }, { name: 'Tue', count: 18 }, { name: 'Wed', count: 15 }, 
    { name: 'Thu', count: 20 }, { name: 'Fri', count: 22 }, { name: 'Sat', count: 14 }
];

const serviceData = [
    { name: 'General Checkup', value: 40, color: 'var(--primary)' },
    { name: 'Teeth Cleaning', value: 30, color: '#8b5cf6' },
    { name: 'Teeth Whitening', value: 15, color: '#f59e0b' },
    { name: 'Root Canal', value: 10, color: '#ef4444' },
    { name: 'Braces', value: 5, color: '#6366f1' }
];

const growthData = [
    { name: 'Jan', patients: 20 }, { name: 'Feb', patients: 35 }, { name: 'Mar', patients: 25 }, 
    { name: 'Apr', patients: 45 }, { name: 'May', patients: 50 }, { name: 'Jun', patients: 65 }
];

const StatBox = ({ title, value, icon: Icon, color, isCurrency }) => (
    <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid #f1f5f9', boxShadow: 'var(--shadow-sm)', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ backgroundColor: `${color}15`, padding: '0.8rem', borderRadius: 'var(--radius-md)', color: color }}>
                <Icon size={20} />
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, opacity: 0.5, textTransform: 'uppercase', letterSpacing: '0.05rem' }}>{title}</span>
        </div>
        <h2 style={{ fontSize: '2.4rem', fontWeight: 700, color: 'var(--on-surface)' }}>
            {isCurrency ? `₹${value.toLocaleString()}` : value}
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#10b981', fontSize: '0.85rem', marginTop: '0.5rem', fontWeight: 600 }}>
            <TrendingUp size={14} /> +12.4% <span style={{ opacity: 0.5, fontWeight: 400 }}>from last month</span>
        </div>
    </div>
);

const Analytics = () => {
    const [appointments] = useLocalStorage('appointments', []);
    
    // Simple revenue estimation: assume average visit price
    const averageVisitPrice = 2500; 
    const totalRevenue = appointments.length * averageVisitPrice;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1 style={{ fontSize: '2rem' }}>Practice Analytics</h1>
                <div style={{ padding: '0.6rem 1.2rem', backgroundColor: 'white', borderRadius: 'var(--radius-md)', border: '1px solid #f1f5f9', fontSize: '0.9rem', fontWeight: 600 }}>Last 6 Months</div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
                <StatBox title="Est. Revenue" value={totalRevenue} icon={DollarSign} color="var(--primary)" isCurrency={true} />
                <StatBox title="New Patients" value={new Set(appointments.map(a => a.phone)).size} icon={UserPlus} color="#8b5cf6" />
                <StatBox title="Efficiency Rate" value="92.4%" icon={Activity} color="#f59e0b" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}>
                {/* Bar Chart */}
                <div style={{ backgroundColor: 'white', padding: '2.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid #f1f5f9', boxShadow: 'var(--shadow-sm)' }}>
                    <h3 style={{ marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}><BarChart2 size={20} /> Weekly Appointments</h3>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={weeklyData}>
                                <XAxis dataKey="name" axisLine={false} tickLine={false} style={{ fontSize: '0.8rem', opacity: 0.5 }} />
                                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                <Bar dataKey="count" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Pie Chart */}
                <div style={{ backgroundColor: 'white', padding: '2.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid #f1f5f9', boxShadow: 'var(--shadow-sm)' }}>
                    <h3 style={{ marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}><PieChart size={20} /> Services Breakdown</h3>
                    <div style={{ height: '300px', display: 'flex', alignItems: 'center', gap: '2rem' }}>
                        <div style={{ flex: 1, height: '100%' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <RePieChart>
                                    <Pie 
                                        data={serviceData} innerRadius={60} outerRadius={100} 
                                        paddingAngle={5} dataKey="value" stroke="none"
                                    >
                                        {serviceData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                </RePieChart>
                            </ResponsiveContainer>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            {serviceData.map(item => (
                                <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '0.85rem' }}>
                                    <div style={{ width: '12px', height: '12px', borderRadius: '3px', backgroundColor: item.color }}></div>
                                    <span style={{ opacity: 0.6 }}>{item.name}</span>
                                    <span style={{ fontWeight: 700 }}>{item.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Line Chart */}
                <div style={{ backgroundColor: 'white', padding: '2.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid #f1f5f9', boxShadow: 'var(--shadow-sm)', gridColumn: '1 / -1' }}>
                    <h3 style={{ marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}><LineChart size={20} /> Patient Growth Trend</h3>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <ReLineChart data={growthData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} style={{ fontSize: '0.8rem', opacity: 0.5 }} />
                                <YAxis axisLine={false} tickLine={false} style={{ fontSize: '0.8rem', opacity: 0.5 }} />
                                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                <Line type="monotone" dataKey="patients" stroke="var(--primary)" strokeWidth={4} dot={{ r: 6, fill: 'var(--primary)', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
                            </ReLineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
