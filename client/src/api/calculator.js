/**
 * Calculator client
 *
 * All calculations run in the browser, so the app works as a static site
 * (GitHub Pages, Vercel, or embedded on any website) with no backend.
 */

import { computeFullReport } from '../engine/calculationService';

export async function calculateReport(dateOfBirth, fullName = '') {
  if (!dateOfBirth) throw new Error('dateOfBirth is required (DD/MM/YYYY)');
  try {
    return computeFullReport(dateOfBirth, undefined, false, fullName || '');
  } catch (err) {
    throw new Error(err.message || 'Calculation failed');
  }
}

export async function exportPdf(dateOfBirth, fullName = '') {
  const report = await calculateReport(dateOfBirth, fullName);
  // Load pdf-lib only when the user exports, to keep the initial bundle small
  const { generatePdf } = await import('../engine/pdfService');
  const bytes = await generatePdf(report);
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `vedic-numerology-${dateOfBirth.replace(/\//g, '-')}.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}
