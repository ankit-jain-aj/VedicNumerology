import React from 'react';
import './Table.css';

function parseDdMmYyyy(str) {
  if (!str) return null;
  const parts = str.split('/').map(Number);
  if (parts.length !== 3) return null;
  return new Date(parts[2], parts[1] - 1, parts[0]);
}

function AntardashaTable({ antardashas, selectedAntardasha, onSelectAntardasha, asOfDate }) {
  const isSelected = (a) =>
    selectedAntardasha && a.year === selectedAntardasha.year && a.planet === selectedAntardasha.planet;

  const isPast = (a) => {
    if (!asOfDate) return false;
    const end = parseDdMmYyyy(a.endDate);
    const asOf = parseDdMmYyyy(asOfDate);
    return end && asOf && end < asOf;
  };

  const isFuture = (a) => {
    if (!asOfDate) return false;
    const start = parseDdMmYyyy(a.startDate);
    const asOf = parseDdMmYyyy(asOfDate);
    return start && asOf && start > asOf;
  };

  return (
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Planet</th>
          </tr>
        </thead>
        <tbody>
          {antardashas.map((a, i) => (
            <tr
              key={i}
              className={`clickable-row ${a.isCurrent ? 'current-row' : ''} ${isPast(a) ? 'past-row' : ''} ${isFuture(a) ? 'future-row' : ''} ${isSelected(a) ? 'selected-row' : ''}`}
              onClick={() => onSelectAntardasha(a)}
            >
              <td>{a.startDate ?? '—'}</td>
              <td>{a.endDate ?? '—'}</td>
              <td>{a.planet}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AntardashaTable;
