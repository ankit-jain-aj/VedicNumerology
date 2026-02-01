/**
 * Calculator API client
 */

const API_BASE = '/api';

export async function calculateReport(dateOfBirth) {
  const res = await fetch(`${API_BASE}/calculate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ dateOfBirth }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Calculation failed');
  return data;
}

export async function exportPdf(dateOfBirth) {
  const res = await fetch(`${API_BASE}/export-pdf`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ dateOfBirth }),
  });
  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.error || 'PDF export failed');
  }
  const blob = await res.blob();
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `vedic-numerology-${dateOfBirth.replace(/\//g, '-')}.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}
