import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { API_BASE_URL } from './config';
import ForecastChart from './components/ForecastChart.jsx';
import ForecastTable from './components/ForecastTable.jsx';
import StatsCards from './components/StatsCards.jsx';
import StaffingControls from './components/StaffingControls.jsx';

function App() {
  const [forecast, setForecast] = useState([]);
  const [loadingForecast, setLoadingForecast] = useState(false);
  const [forecastError, setForecastError] = useState(null);

  const [staffingResult, setStaffingResult] = useState(null);
  const [loadingStaffing, setLoadingStaffing] = useState(false);
  const [staffingError, setStaffingError] = useState(null);

  useEffect(() => {
    async function fetchForecast() {
      setLoadingForecast(true);
      setForecastError(null);
      try {
        const { data } = await axios.get(`${API_BASE_URL}/forecast`);
        setForecast(data);
      } catch (err) {
        setForecastError('Unable to load forecast data.');
      } finally {
        setLoadingForecast(false);
      }
    }

    fetchForecast();
  }, []);

  const stats = useMemo(() => {
    if (!forecast || forecast.length === 0) {
      return null;
    }
    const guestsArray = forecast.map(f => f.predicted_guests);
    const currentHourForecast = guestsArray[0];
    const maxForecastedCrowd = Math.max(...guestsArray);
    const avg =
      guestsArray.reduce((sum, v) => sum + v, 0) / guestsArray.length;

    const peakIndex = guestsArray.indexOf(maxForecastedCrowd);
    const peakTimestamp = forecast[peakIndex]?.timestamp ?? null;

    return {
      currentHourForecast,
      maxForecastedCrowd,
      averageCrowd: avg,
      peakTimestamp
    };
  }, [forecast]);

  const handleGenerateStaffingPlan = async () => {
    setLoadingStaffing(true);
    setStaffingError(null);
    try {
      const { data } = await axios.post(`${API_BASE_URL}/staffing-plan`);
      setStaffingResult(data);
    } catch (err) {
      setStaffingError('Unable to generate staffing plan.');
    } finally {
      setLoadingStaffing(false);
    }
  };

  const handleDownloadReport = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/staffing-report`, {
        responseType: 'blob'
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute(
        'download',
        'airport-lounge-staffing-report.pdf'
      );
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      // Simple alert keeps UX clear without additional state.
      // eslint-disable-next-line no-alert
      alert('Failed to download report.');
    }
  };

  return (
    <div className="app-root">
      <header className="app-header">
        <div>
          <h1>Airport Lounge Crowd Dashboard</h1>
          <p className="subtitle">
            6-hour forecast, staffing recommendations and PDF reporting.
          </p>
        </div>
      </header>

      <main className="app-main">
        <section className="panel">
          <div className="panel-header">
            <h2>Forecast Overview</h2>
            {loadingForecast && (
              <span className="badge badge-pill">Loading…</span>
            )}
          </div>
          {forecastError && (
            <div className="error-banner">{forecastError}</div>
          )}

          {stats && (
            <StatsCards
              currentHour={stats.currentHourForecast}
              maxCrowd={stats.maxForecastedCrowd}
              avgCrowd={stats.averageCrowd}
              peakTimestamp={stats.peakTimestamp}
            />
          )}

          <div className="layout-two-columns">
            <div className="column">
              <ForecastChart
                data={forecast}
                peakTimestamp={stats?.peakTimestamp}
              />
            </div>
            <div className="column">
              <ForecastTable
                data={forecast}
                peakTimestamp={stats?.peakTimestamp}
              />
            </div>
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <h2>Staffing Plan</h2>
          </div>

          <StaffingControls
            onGenerate={handleGenerateStaffingPlan}
            onDownloadReport={handleDownloadReport}
            loadingGenerate={loadingStaffing}
            hasStaffingPlan={!!staffingResult}
          />

          {staffingError && (
            <div className="error-banner">{staffingError}</div>
          )}

          {staffingResult && (
            <div className="staffing-table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Predicted Guests</th>
                    <th>Recommended Staff (Rule-Based)</th>
                    <th>Recommended Staff (IP Style)</th>
                  </tr>
                </thead>
                <tbody>
                  {staffingResult.forecast.map((entry, idx) => {
                    const ts = new Date(entry.timestamp);
                    const ruleStaff =
                      staffingResult.ruleBasedPlan[idx].recommended_staff;
                    const ipStaff =
                      staffingResult.integerProgrammingPlan[idx]
                        .recommended_staff;

                    const isPeak =
                      entry.timestamp ===
                      staffingResult.summary.maxForecastedTimestamp;

                    return (
                      <tr
                        key={entry.timestamp}
                        className={isPeak ? 'row-peak' : ''}
                      >
                        <td>{ts.toLocaleString()}</td>
                        <td>{entry.predicted_guests}</td>
                        <td>{ruleStaff}</td>
                        <td>{ipStaff}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;

