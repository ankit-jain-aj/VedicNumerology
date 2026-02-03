import React from 'react';
import { analyzeGrid } from '../utils/gridAnalysis';
import DashaHighlightGrid from './DashaHighlightGrid';
import './GridAnalysis.css';

function hasPlanes(planes) {
  return (planes?.rows?.length || 0) > 0 ||
    (planes?.columns?.length || 0) > 0 ||
    (planes?.crosses?.length || 0) > 0 ||
    (planes?.trines?.length || 0) > 0;
}

function GridAnalysis({ selectedPratya, mahadashaNumber, antardashaNumber, baseGrid, fullNameNumber }) {
  if (!selectedPratya) {
    return (
      <div className="grid-analysis-section">
        <p className="grid-analysis-placeholder">Select a Pratyantardasha grid above to view its analysis, interpretation, and remedies.</p>
      </div>
    );
  }

  const gridCounts = selectedPratya.gridCounts || {};
  const analysis = analyzeGrid(gridCounts);

  return (
    <div className="grid-analysis-section">
      <div className="grid-analysis-header">
        <h3 className="grid-analysis-title">
          Analysis: {selectedPratya.planet} ({selectedPratya.startDate} – {selectedPratya.endDate})
        </h3>
        <div className="grid-analysis-grid-preview">
          <DashaHighlightGrid
            gridCounts={gridCounts}
            baseGrid={baseGrid}
            mahadashaNumber={mahadashaNumber}
            antardashaNumber={antardashaNumber}
            pratyantardashaNumber={selectedPratya.number}
            fullNameNumber={fullNameNumber}
          />
        </div>
      </div>

      <div className="grid-analysis-content">
        {hasPlanes(analysis.planes) && (
          <div className="analysis-block">
            <h4>Planes Present</h4>
            <ul className="planes-list">
              {analysis.planes.rows.length > 0 && (
                <li><strong>Complete rows:</strong> {analysis.planes.rows.join(', ')}</li>
              )}
              {analysis.planes.columns.length > 0 && (
                <li><strong>Complete columns:</strong> {analysis.planes.columns.join(', ')}</li>
              )}
              {analysis.planes.crosses.length > 0 && (
                <li><strong>Complete crosses:</strong> {analysis.planes.crosses.join(', ')}</li>
              )}
              {analysis.planes.trines.length > 0 && (
                <li><strong>Complete trines:</strong> {analysis.planes.trines.join(', ')}</li>
              )}
            </ul>
          </div>
        )}

        {analysis.yogs.length > 0 && (
          <div className="analysis-block">
            <h4>Yogas Detected</h4>
            <ul className="yog-list">
              {analysis.yogs.map((y, i) => (
                <li key={i} className={`yog-item yog-${y.type.toLowerCase()}`}>
                  <strong>{y.name}</strong> — {y.meaning}
                </li>
              ))}
            </ul>
          </div>
        )}

        {analysis.combinations.length > 0 && (
          <div className="analysis-block">
            <h4>Notable Combinations</h4>
            <ul className="combo-list">
              {analysis.combinations.map((c, i) => (
                <li key={i}>
                  {c.name && <strong>{c.name}: </strong>}
                  {c.desc}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="analysis-block">
          <h4>Interpretation</h4>
          <p className="interpretation-text">{analysis.interpretation}</p>
        </div>

        <div className="analysis-block">
          <h4>Remedies</h4>
          <ul className="remedies-list">
            {analysis.remedies.map((r, i) => (
              <li key={i}>
                <strong>{r.for}:</strong> {r.remedy}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default GridAnalysis;
