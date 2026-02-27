const axios = require('axios');
const config = require('../config');

/**
 * Fetches a 6-hour forecast time series from an external ML service,
 * if configured. Otherwise, falls back to a deterministic mock forecast
 * that respects the expected response format.
 *
 * Each item:
 * {
 *   timestamp: ISO-8601 string,
 *   predicted_guests: number
 * }
 */
async function getForecast() {
  if (config.mlApiBaseUrl) {
    const url = `${config.mlApiBaseUrl.replace(/\/+$/, '')}/api/forecast`;
    const { data } = await axios.get(url);
    return data;
  }

  // Fallback: simple deterministic 6-hour forecast for demo purposes.
  const now = new Date();
  now.setMinutes(0, 0, 0);

  const baseGuests = 140;
  const forecast = [];

  for (let i = 0; i < 6; i += 1) {
    const ts = new Date(now.getTime() + i * 60 * 60 * 1000);

    // Simple pattern: ramp up to a peak, then down.
    const hourIndex = i;
    let factor;
    if (hourIndex <= 2) {
      factor = 1 + hourIndex * 0.25; // increase early
    } else {
      factor = 1.5 - (hourIndex - 2) * 0.15; // decrease later
    }

    const predictedGuests = Math.round(baseGuests * factor);

    forecast.push({
      timestamp: ts.toISOString(),
      predicted_guests: predictedGuests
    });
  }

  return forecast;
}

module.exports = {
  getForecast
};

