import React from 'react';
import { Users, Zap, Activity, Clock } from 'lucide-react';

function formatNumber(value) {
  if (value == null) return 'N/A';
  return Math.round(value);
}

function StatsCards({ currentHour, maxCrowd, avgCrowd, peakTimestamp }) {
  const peakTimeLabel = peakTimestamp
    ? new Date(peakTimestamp).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      })
    : 'N/A';

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <h3><Users size={18} color="#3b82f6" /> Current Hour</h3>
        <p className="stat-value">{formatNumber(currentHour)}</p>
        <p className="stat-caption">Expected guests right now.</p>
      </div>
      
      <div className="stat-card">
        <h3><Zap size={18} color="#f59e0b" /> Max Crowd</h3>
        <p className="stat-value text-danger">
          {formatNumber(maxCrowd)} <span style={{ fontSize: '1.2rem', fontWeight: '400', color: '#94a3b8' }}>guests</span>
        </p>
        <p className="stat-caption">Predicted peak load.</p>
      </div>
      
      <div className="stat-card">
        <h3><Activity size={18} color="#10b981" /> 6-Hr Average</h3>
        <p className="stat-value">
          {formatNumber(avgCrowd)} <span style={{ fontSize: '1.2rem', fontWeight: '400', color: '#94a3b8' }}>guests</span>
        </p>
        <p className="stat-caption">Smoothed demand horizon.</p>
      </div>
      
      <div className="stat-card">
        <h3><Clock size={18} color="#a855f7" /> Peak Time</h3>
        <p className="stat-value">{peakTimeLabel}</p>
        <p className="stat-caption">Local time for max forecast.</p>
      </div>
    </div>
  );
}

export default StatsCards;