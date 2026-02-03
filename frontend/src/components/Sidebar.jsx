import React from 'react';
import { LayoutDashboard, BarChart2, Zap, Info } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'analysis', label: 'Data Analysis', icon: BarChart2 },
        { id: 'prediction', label: 'Prediction', icon: Zap },
        { id: 'about', label: 'About', icon: Info },
    ];

    return (
        <div className="sidebar">
            <div style={{ marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ width: '32px', height: '32px', background: 'var(--color-primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
                    G
                </div>
                <h2 style={{ fontSize: '1.25rem', color: 'var(--color-primary)' }}>GreenAI</h2>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                padding: '0.75rem 1rem',
                                borderRadius: 'var(--radius-lg)',
                                border: 'none',
                                background: isActive ? 'var(--color-primary)' : 'transparent',
                                color: isActive ? 'white' : 'var(--color-text-muted)',
                                fontWeight: isActive ? 600 : 500,
                                textAlign: 'left',
                                transition: 'all 0.2s',
                            }}
                        >
                            <Icon size={20} />
                            {item.label}
                        </button>
                    );
                })}
            </nav>

            <div style={{ marginTop: 'auto', padding: '1rem', background: '#f0fdf4', borderRadius: 'var(--radius-lg)', border: '1px solid #dcfce7' }}>
                <p style={{ fontSize: '0.75rem', color: '#166534', fontWeight: 600 }}>Status: Online</p>
                <p style={{ fontSize: '0.75rem', color: '#15803d' }}>System Healthy</p>
            </div>
        </div>
    );
};

export default Sidebar;
