/**
 * Calculator API client
 */

const API_BASE = '/api';

async function parseJsonResponse(res) {
  const text = await res.text();
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    const msg = text?.includes('Proxy error') || text?.includes('ECONNREFUSED')
      ? 'Cannot connect to server. Make sure the backend is running on http://localhost:5000'
      : (text || 'Invalid response from server');
    throw new Error(msg);
  }
}

export async function calculateReport(dateOfBirth, fullName = '') {
  const res = await fetch(`${API_BASE}/calculate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ dateOfBirth, fullName: fullName || '' }),
  });
  const data = await parseJsonResponse(res);
  if (!res.ok) throw new Error(data.error || 'Calculation failed');
  return data;
}

export async function exportPdf(dateOfBirth, fullName = '') {
  const res = await fetch(`${API_BASE}/export-pdf`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ dateOfBirth, fullName: fullName || '' }),
  });
  if (!res.ok) {
    const data = await parseJsonResponse(res);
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
