import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Leaf, DollarSign } from 'lucide-react';

const PredictionPanel = ({ prediction }) => {
    if (!prediction) return null;

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card"
            style={{ background: 'linear-gradient(135deg, #1e6f42 0%, #10b981 100%)', color: 'white', border: 'none' }}
        >
            <h3 style={{ color: 'white', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '0.5rem' }}>
                AI Forecast (Next 24h)
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: 'rgba(255,255,255,0.2)', padding: '0.75rem', borderRadius: '50%' }}>
                        <Zap size={24} color="white" fill="white" />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Usage</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{prediction.predicted_usage.toFixed(2)} kWh</div>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: 'rgba(255,255,255,0.2)', padding: '0.75rem', borderRadius: '50%' }}>
                        <DollarSign size={24} color="white" />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Est. Cost</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>${prediction.estimated_bill.toFixed(2)}</div>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: 'rgba(255,255,255,0.2)', padding: '0.75rem', borderRadius: '50%' }}>
                        <Leaf size={24} color="white" />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>CO₂ Footprint</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{prediction.co2_emissions.toFixed(2)} kg</div>
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '2rem', background: 'rgba(0,0,0,0.1)', padding: '1rem', borderRadius: '0.5rem', fontSize: '0.875rem' }}>
                💡 Insight: Your predicted usage is stable. Consider shifting high-load appliances to off-peak hours.
            </div>
        </motion.div>
    );
};

export default PredictionPanel;
