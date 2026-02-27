const express = require('express');
const forecastService = require('../services/forecastService');
const staffingService = require('../services/staffingService');
const pdfService = require('../services/pdfService');

const router = express.Router();

// GET /api/forecast
// Returns the 6-hour forecast time series in the required format.
router.get('/forecast', async (req, res) => {
  try {
    const forecast = await forecastService.getForecast();
    res.json(forecast);
  } catch (err) {
    // Non-sensitive error response for clients.
    res.status(500).json({ error: 'Failed to fetch forecast data.' });
  }
});

// POST /api/staffing-plan
// Computes staffing recommendations based on the forecast.
router.post('/staffing-plan', async (req, res) => {
  try {
    const forecast = await forecastService.getForecast();
    const result = staffingService.buildStaffingResponse(forecast);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate staffing plan.' });
  }
});

// GET /api/staffing-report
// Generates and streams a PDF staffing recommendation report.
router.get('/staffing-report', async (req, res) => {
  try {
    const forecast = await forecastService.getForecast();
    const staffingResult = staffingService.buildStaffingResponse(forecast);
    const pdfBuffer = await pdfService.generateStaffingReportPdf(staffingResult);

    const fileName = `airport-lounge-staffing-report-${new Date()
      .toISOString()
      .slice(0, 19)
      .replace(/[:T]/g, '-')}.pdf`;

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
    res.send(pdfBuffer);
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate PDF report.' });
  }
});

module.exports = router;

