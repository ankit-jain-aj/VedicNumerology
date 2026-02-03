import React, { useState } from 'react';
import InputForm from './components/InputForm';
import Summary from './components/Summary';
import ReportDisplay from './components/ReportDisplay';
import { calculateReport, exportPdf } from './api/calculator';
import './App.css';

function App() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCalculate = async (dateOfBirth, fullName = '') => {
    setLoading(true);
    setError(null);
    try {
      const result = await calculateReport(dateOfBirth, fullName);
      setReport(result);
    } catch (err) {
      setError(err.message || 'Calculation failed');
      setReport(null);
    } finally {
      setLoading(false);
    }
  };

  const handleExportPdf = async () => {
    if (!report) return;
    setLoading(true);
    setError(null);
    try {
      await exportPdf(report.input.dateOfBirth, report.input?.fullName || '');
    } catch (err) {
      setError(err.message || 'PDF export failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Vedic Numerology</h1>
        <p className="tagline">Discover your cosmic numbers</p>
      </header>

      <main className="app-main">
        <div className="input-column">
          <InputForm
            onSubmit={handleCalculate}
            onExportPdf={handleExportPdf}
            disabled={loading}
            hasReport={!!report}
          />
        </div>
        {report && !loading && (
          <div className="summary-section-wrapper">
            <Summary report={report} />
          </div>
        )}
        {error && <div className="error-banner">{error}</div>}
        {loading && <div className="loading">Calculating...</div>}
        {report && !loading && <ReportDisplay report={report} />}
      </main>

      <footer className="app-footer">
        <small>Vedic Numerology &copy; {new Date().getFullYear()}</small>
      </footer>
    </div>
  );
}

export default App;
