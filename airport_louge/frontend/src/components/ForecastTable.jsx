import React from 'react';

function ForecastTable({ data, peakTimestamp }) {
  if (!data || data.length === 0) {
    return <div className="empty-state">No forecast data available.</div>;
  }

  return (
    <div className="table-container">
      <h3 className="chart-title">6-Hour Forecast (Table)</h3>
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
                  <td>{ts.toLocaleString()}</td>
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

