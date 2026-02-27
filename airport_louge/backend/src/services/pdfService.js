const PDFDocument = require('pdfkit');

/**
 * Builds a PDF buffer containing the staffing recommendation report.
 *
 * Content:
 * - Title
 * - Generation date/time
 * - 6-hour forecast table
 * - Recommended staff per hour
 * - Peak hour summary
 * - Total staff-hours
 * - Short explanatory paragraph
 */
function generateStaffingReportPdf(staffingResult) {
  const {
    forecast,
    ruleBasedPlan,
    summary
  } = staffingResult;

  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 40 });
    const chunks = [];

    doc.on('data', chunk => chunks.push(chunk));
    doc.on('end', () => {
      resolve(Buffer.concat(chunks));
    });
    doc.on('error', reject);

    const generationDate = new Date();

    // Title
    doc.fontSize(20).text('Airport Lounge Staffing Recommendation Report', {
      align: 'center'
    });

    doc.moveDown(0.5);
    doc
      .fontSize(10)
      .text(`Generated at: ${generationDate.toISOString()}`, { align: 'center' });

    doc.moveDown(1.5);

    // Peak summary and high-level stats.
    doc.fontSize(12).text('Summary', { underline: true });
    doc.moveDown(0.5);

    const peakHour = new Date(summary.maxForecastedTimestamp);

    doc.fontSize(10);
    doc.text(`Current hour forecast: ${summary.currentHourForecast ?? 'N/A'} guests`);
    doc.text(`Maximum forecasted crowd: ${summary.maxForecastedCrowd} guests`);
    doc.text(`Peak hour (max crowd): ${peakHour.toISOString()}`);
    doc.text(`Average crowd over next 6 hours: ${summary.averageCrowd.toFixed(1)} guests`);
    doc.text(`Total staff-hours (rule-based): ${summary.totalStaffHoursRuleBased}`);
    doc.text(
      `Total staff-hours (integer programming style): ${summary.totalStaffHoursIntegerProgramming}`
    );

    doc.moveDown(1);

    // Explanation paragraph.
    doc.fontSize(11).text(
      'Staff recommendations are generated using predefined capacity constraints ' +
        'and peak load buffer rules. For each forecasted hour, the system accounts ' +
        'for the expected number of guests, a minimum staffing floor, and an ' +
        'additional buffer during peak periods to provide a robust operating margin.',
      {
        align: 'left'
      }
    );

    doc.moveDown(1.5);

    // Forecast table header.
    doc.fontSize(12).text('6-Hour Forecast and Staffing Plan', {
      underline: true
    });
    doc.moveDown(0.5);

    doc.fontSize(10);

    const tableHeader = [
      'Time',
      'Predicted Guests',
      'Recommended Staff (Rule-Based)',
      'Recommended Staff (IP Style)'
    ];

    const colWidths = [130, 120, 170, 170];

    function drawRow(values, isHeader = false) {
      const startX = doc.x;
      let offsetX = 0;

      values.forEach((value, index) => {
        doc
          .font(isHeader ? 'Helvetica-Bold' : 'Helvetica')
          .text(String(value), startX + offsetX, doc.y, {
            width: colWidths[index],
            continued: index !== values.length - 1
          });
        offsetX += colWidths[index];
      });
      doc.text(''); // finish the line
    }

    drawRow(tableHeader, true);
    doc.moveDown(0.2);

    forecast.forEach((entry, idx) => {
      const ts = new Date(entry.timestamp);
      const ruleStaff = ruleBasedPlan[idx].recommended_staff;

      const ipStaff = staffingResult.integerProgrammingPlan[idx].recommended_staff;

      const rowValues = [
        ts.toISOString(),
        entry.predicted_guests,
        ruleStaff,
        ipStaff
      ];

      drawRow(rowValues, false);
      doc.moveDown(0.1);
    });

    doc.end();
  });
}

module.exports = {
  generateStaffingReportPdf
};

