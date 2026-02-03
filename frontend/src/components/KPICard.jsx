import React from 'react';
import { motion } from 'framer-motion';

const KPICard = ({ title, value, subtext, icon: Icon, delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay }}
            className="card"
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
        >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span className="stat-label">{title}</span>
                {Icon && <Icon size={20} className="text-emerald-600" style={{ color: 'var(--color-primary)' }} />}
            </div>
            <div>
                <div className="stat-value">{value}</div>
                {subtext && <div style={{ fontSize: '0.8rem', color: subtext.includes('+') ? '#10b981' : '#6b7280', marginTop: '0.25rem' }}>{subtext}</div>}
            </div>
        </motion.div>
    );
};

export default KPICard;
