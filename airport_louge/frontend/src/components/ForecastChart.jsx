import React from 'react';
import {
  AreaChart,
  Area,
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
      <h3 className="chart-title">Demand Trajectory</h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorGuests" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.6}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
          <XAxis 
            dataKey="hourLabel" 
            stroke="#64748b" 
            tick={{ fill: '#64748b', fontSize: 12 }} 
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="#64748b" 
            tick={{ fill: '#64748b', fontSize: 12 }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{ borderRadius: '12px', border: 'none' }}
            formatter={value => [`${value} Guests`, 'Predicted']}
          />
          <Area
            type="monotone"
            dataKey="predicted_guests"
            stroke="#a855f7"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorGuests)"
            activeDot={{ r: 8, fill: '#fff', stroke: '#a855f7', strokeWidth: 2 }}
            dot={(point) => {
              const isPeak = point.payload.timestamp === peakTimestamp;
              if (!isPeak) return null;
              return (
                <circle
                  key={point.payload.timestamp}
                  cx={point.cx}
                  cy={point.cy}
                  r={6}
                  fill="#f59e0b"
                  stroke="#fff"
                  strokeWidth={2}
                  style={{ filter: 'drop-shadow(0 0 8px rgba(245, 158, 11, 0.8))' }}
                />
              );
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ForecastChart;