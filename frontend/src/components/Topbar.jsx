import React from 'react';
import { Bell, Search } from 'lucide-react';

const Topbar = ({ title }) => {
    return (
        <div className="topbar">
            <div style={{ flex: 1 }}></div>

            <h2 style={{
                fontSize: '1.75rem',
                fontWeight: 800,
                color: 'var(--color-primary)',
                textAlign: 'center',
                flex: 2,
                letterSpacing: '-0.5px'
            }}>
                {title === 'Dashboard' ? 'Smart Energy Analytics' : title}
            </h2>

            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'white', padding: '0.5rem 1rem', borderRadius: '2rem', border: '1px solid #e5e7eb' }}>
                    <Search size={16} color="#9ca3af" />
                    <input
                        type="text"
                        placeholder="Search..."
                        style={{ border: 'none', outline: 'none', fontSize: '0.875rem', color: '#374151', width: '100px' }}
                    />
                </div>
                <button style={{ background: 'none', border: 'none', color: '#6b7280' }}>
                    <Bell size={20} />
                </button>

                {/* Profile Circle */}
                <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #1e6f42 0%, #10b981 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 600,
                    cursor: 'pointer',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    AD
                </div>
            </div>
        </div>
    );
};

export default Topbar;
