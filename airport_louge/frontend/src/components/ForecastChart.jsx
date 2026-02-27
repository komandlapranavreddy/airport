import React from 'react';
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

function ForecastChart({ data, peakTimestamp }) {
  if (!data || data.length === 0) {
    return <div className="empty-state">No forecast data available.</div>;
  }

  const chartData = data.map(item => ({
    ...item,
    hourLabel: new Date(item.timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    })
  }));

  return (
    <div className="chart-container">
      <h3 className="chart-title">6-Hour Forecast (Guests)</h3>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="hourLabel" />
          <YAxis />
          <Tooltip
            formatter={value => [`${value} guests`, 'Predicted']}
          />
          <Line
            type="monotone"
            dataKey="predicted_guests"
            stroke="#2563eb"
            strokeWidth={2}
            dot={point => {
              const isPeak = point.payload.timestamp === peakTimestamp;
              return (
                <circle
                  cx={point.cx}
                  cy={point.cy}
                  r={isPeak ? 6 : 3}
                  fill={isPeak ? '#dc2626' : '#2563eb'}
                  stroke="#ffffff"
                  strokeWidth={1}
                />
              );
            }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ForecastChart;

