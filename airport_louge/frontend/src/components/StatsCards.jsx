import React from 'react';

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
        <h3>Current Hour Forecast</h3>
        <p className="stat-value">{formatNumber(currentHour)}</p>
        <p className="stat-caption">Expected guests in the upcoming hour.</p>
      </div>
      <div className="stat-card">
        <h3>Maximum Forecasted Crowd</h3>
        <p className="stat-value text-danger">
          {formatNumber(maxCrowd)} guests
        </p>
        <p className="stat-caption">Predicted peak load across 6 hours.</p>
      </div>
      <div className="stat-card">
        <h3>Average Next 6 Hours</h3>
        <p className="stat-value">{formatNumber(avgCrowd)} guests</p>
        <p className="stat-caption">Smoothed demand over the horizon.</p>
      </div>
      <div className="stat-card">
        <h3>Peak Hour</h3>
        <p className="stat-value">{peakTimeLabel}</p>
        <p className="stat-caption">Local time for the max forecast.</p>
      </div>
    </div>
  );
}

export default StatsCards;

