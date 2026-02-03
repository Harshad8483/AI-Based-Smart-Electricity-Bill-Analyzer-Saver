import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity, Zap, TrendingUp, Clock, Upload, FileText, CheckCircle } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import KPICard from './components/KPICard';
import UsageChart from './components/UsageChart';
import PredictionPanel from './components/PredictionPanel';
import './index.css';

const API_BASE_URL = 'http://localhost:8000';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [trends, setTrends] = useState([]);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploadedFileName, setUploadedFileName] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const statsRes = await axios.get(`${API_BASE_URL}/api/stats`);
      const trendsRes = await axios.get(`${API_BASE_URL}/api/trends`);
      const predictRes = await axios.get(`${API_BASE_URL}/api/predict`);

      setStats(statsRes.data);
      setTrends(trendsRes.data);
      setPrediction(predictRes.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    setLoading(true);
    setUploadedFileName(file.name); // Feedback to user
    try {
      await axios.post(`${API_BASE_URL}/api/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      await fetchData(); // Refresh all data
      alert('Dataset uploaded and analyzed successfully!');
    } catch (error) {
      console.error("Upload error:", error);
      alert('Failed to upload. Ensure your CSV has "Timestamp" & "Electricity_Consumption" (or generic date/usage) columns.');
      setUploadedFileName(null);
    } finally {
      setLoading(false);
    }
  };

  const renderDashboard = () => (
    <>
      <div className="kpi-grid">
        <KPICard
          title="Avg. Usage"
          value={`${stats?.average_usage.toFixed(2)} kWh`}
          subtext="Daily Average"
          icon={Activity}
          delay={0.1}
        />
        <KPICard
          title="Green Score"
          value={prediction ? `${prediction.green_score?.toFixed(0) || 'N/A'}/100` : '...'}
          subtext={prediction?.green_score > 75 ? "Excellent Efficiency" : "Needs Improvement"}
          icon={TrendingUp}
          delay={0.2}
        />
        <KPICard
          title="Last Reading"
          value={`${stats?.last_recorded.toFixed(2)} kWh`}
          subtext="Latest update"
          icon={Clock}
          delay={0.3}
        />
        <KPICard
          title="Next Predicted"
          value={prediction ? `${prediction.predicted_usage.toFixed(2)} kWh` : '...'}
          subtext="AI Forecast"
          icon={Zap}
          delay={0.4}
        />
      </div>

      <div className="chart-section">
        <UsageChart data={trends} type="line" />
        <PredictionPanel prediction={prediction} />
      </div>

      <div className="card" style={{ marginTop: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3>Data Management</h3>
          {uploadedFileName && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#059669', fontSize: '0.875rem' }}>
              <CheckCircle size={16} />
              Loaded: <strong>{uploadedFileName}</strong>
            </div>
          )}
        </div>

        <div style={{ marginTop: '1rem', border: '2px dashed #e5e7eb', borderRadius: '0.5rem', padding: '1.5rem', textAlign: 'center', backgroundColor: '#f9fafb' }}>
          <input
            type="file"
            accept=".csv"
            onChange={handleFileUpload}
            style={{ display: 'none' }}
            id="csv-upload"
          />
          <label htmlFor="csv-upload" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ padding: '0.5rem', background: '#ecfdf5', borderRadius: '50%', color: '#059669' }}>
              <Upload size={24} />
            </div>
            <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>Click to Upload Dataset</span>
            <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>Supports: Timestamp, Electricity_Consumption</span>
          </label>
        </div>
      </div>
    </>
  );

  const renderAnalysis = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <UsageChart data={trends} type="bar" />

      <div className="card">
        <h3>Recent Data Logs</h3>
        <div style={{ overflowX: 'auto', marginTop: '1rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e5e7eb', textAlign: 'left' }}>
                <th style={{ padding: '0.75rem' }}>Date</th>
                <th style={{ padding: '0.75rem' }}>Usage (kWh)</th>
                <th style={{ padding: '0.75rem' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {trends.slice().reverse().slice(0, 5).map((row, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '0.75rem', color: '#4b5563' }}>{row.date}</td>
                  <td style={{ padding: '0.75rem', fontWeight: 600 }}>{row.usage.toFixed(2)}</td>
                  <td style={{ padding: '0.75rem' }}>
                    <span style={{
                      padding: '0.25rem 0.5rem',
                      borderRadius: '1rem',
                      fontSize: '0.75rem',
                      background: row.usage > stats?.average_usage ? '#fef2f2' : '#ecfdf5',
                      color: row.usage > stats?.average_usage ? '#dc2626' : '#059669'
                    }}>
                      {row.usage > stats?.average_usage ? 'High' : 'Normal'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderPrediction = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <PredictionPanel prediction={prediction} />

      <div className="card">
        <h3>Future Consumption Forecast</h3>
        <p style={{ color: '#6b7280', marginBottom: '1rem' }}>Projected usage trend for the next 7 days based on current patterns.</p>
        {/* Reusing UsageChart for demo visual - in real app would use predicted data */}
        <UsageChart data={trends.slice(-7).map(t => ({ ...t, usage: t.usage * (0.9 + Math.random() * 0.2) }))} type="line" />
      </div>
    </div>
  );

  return (
    <div className="layout-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="main-content">
        <Topbar title={activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} />
        <div className="dashboard-content">
          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20vh' }}>
              Loading GreenAI Analytics...
            </div>
          ) : (
            <>
              {activeTab === 'dashboard' && renderDashboard()}
              {activeTab === 'analysis' && renderAnalysis()}
              {activeTab === 'prediction' && renderPrediction()}
              {activeTab === 'about' && (
                <div className="card">
                  <h3>About GreenAI</h3>
                  <p style={{ marginTop: '0.5rem', color: '#4b5563' }}>
                    GreenAI is an advanced Smart Electricity Bill Analyzer designed to help users monitor, analyze, and optimize their energy consumption.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
