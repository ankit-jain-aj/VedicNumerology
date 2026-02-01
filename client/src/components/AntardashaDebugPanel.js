import React from 'react';
import './AntardashaDebugPanel.css';

/**
 * Shows the Antardasha formula breakdown for debugging.
 * Formula: (yearLastTwo + birthMonth + birthNumber + weekdayNum) → reduce to single digit
 */
function AntardashaDebugPanel({ antardashas, displayMahadasha }) {
  const withDebug = antardashas.filter((a) => a.debug);
  if (withDebug.length === 0) return null;

  return (
    <div className="antardasha-debug-panel">
      <h4 className="antardasha-debug-title">Antardasha formula (debug)</h4>
      <p className="antardasha-debug-formula">
        Year: last 2 digits + birth month + birth number + weekday of previous birthday → reduce to 1 digit
      </p>
      <p className="antardasha-debug-context">
        Mahadasha: {displayMahadasha?.planet} ({displayMahadasha?.startDate} – {displayMahadasha?.endDate})
      </p>
      <div className="antardasha-debug-table-wrap">
        <table className="antardasha-debug-table">
          <thead>
            <tr>
              <th>Year</th>
              <th>Prev birthday</th>
              <th>Weekday #</th>
              <th>Year%100</th>
              <th>+ Month</th>
              <th>+ Birth #</th>
              <th>Sum</th>
              <th>Reduced</th>
              <th>Planet</th>
            </tr>
          </thead>
          <tbody>
            {withDebug.map((a, i) => (
              <tr key={i} className={a.isCurrent ? 'debug-current' : ''}>
                <td>{a.debug.year}</td>
                <td>{a.debug.prevBdayStr} ({a.debug.prevBdayWeekday})</td>
                <td>{a.debug.weekdayNum}</td>
                <td>{a.debug.yearLastTwo}</td>
                <td>+{a.debug.birthMonth}</td>
                <td>+{a.debug.birthNumber}</td>
                <td>{a.debug.sum}</td>
                <td>→ {a.debug.reducedDigit}</td>
                <td><strong>{a.debug.planet}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AntardashaDebugPanel;
