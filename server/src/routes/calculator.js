/**
 * Calculator API routes
 */

const express = require('express');
const router = express.Router();
const { computeFullReport } = require('../services/calculationService');
const { generatePdf } = require('../services/pdfService');

/**
 * POST /api/calculate
 * Compute full Vedic Numerology report
 * Body: { dateOfBirth: "DD/MM/YYYY", asOfDate?: "DD/MM/YYYY" }
 */
router.post('/calculate', (req, res) => {
  try {
    const { dateOfBirth, fullName, asOfDate, debug } = req.body;
    if (!dateOfBirth) {
      return res.status(400).json({ error: 'dateOfBirth is required (DD/MM/YYYY)' });
    }
    const report = computeFullReport(dateOfBirth, asOfDate, !!debug, fullName || '');
    res.json(report);
  } catch (err) {
    res.status(400).json({ error: err.message || 'Invalid input' });
  }
});

/**
 * POST /api/export-pdf
 * Generate and return PDF report
 * Body: { dateOfBirth: "DD/MM/YYYY", asOfDate?: "DD/MM/YYYY" }
 */
router.post('/export-pdf', async (req, res) => {
  try {
    const { dateOfBirth, fullName, asOfDate } = req.body;
    if (!dateOfBirth) {
      return res.status(400).json({ error: 'dateOfBirth is required (DD/MM/YYYY)' });
    }
    const report = computeFullReport(dateOfBirth, asOfDate, false, fullName || '');
    const pdfBuffer = await generatePdf(report);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="vedic-numerology-report-${report.input.dateOfBirth.replace(/\//g, '-')}.pdf"`
    );
    res.send(pdfBuffer);
  } catch (err) {
    res.status(400).json({ error: err.message || 'Failed to generate PDF' });
  }
});

module.exports = router;
