import React from 'react';
import { Flame } from 'lucide-react';

function ForecastTable({ data, peakTimestamp }) {
  if (!data || data.length === 0) {
    return <div className="empty-state">No forecast data available.</div>;
  }

  return (
    <div className="table-container">
      <h3 className="chart-title">Timeline Breakdown</h3>
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>Time</th>
              <th>Predicted Guests</th>
            </tr>
          </thead>
          <tbody>
            {data.map(entry => {
              const ts = new Date(entry.timestamp);
              const isPeak = entry.timestamp === peakTimestamp;

              return (
                <tr
                  key={entry.timestamp}
                  className={isPeak ? 'row-peak' : ''}
                >
                  <td style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {ts.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    {isPeak && <Flame size={16} color="#f59e0b" style={{ filter: 'drop-shadow(0 0 5px rgba(245,158,11,0.5))' }} />}
                  </td>
                  <td>{entry.predicted_guests}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ForecastTable;