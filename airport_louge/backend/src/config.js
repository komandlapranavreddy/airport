require('dotenv').config();

// Centralised configuration for the backend service.
const config = {
  port: process.env.PORT || 4000,
  mlApiBaseUrl: process.env.ML_API_BASE_URL || null
};

module.exports = config;

