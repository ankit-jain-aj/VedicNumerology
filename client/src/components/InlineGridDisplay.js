import React from 'react';
import { parseGridFromText } from '../utils/vedicUtils';
import './InlineGridDisplay.css';

const GRID_LAYOUT = [
  [3, 1, 9],
  [6, 7, 5],
  [2, 8, 4],
];

function InlineGridDisplay({ gridText }) {
  if (!gridText) return <span className="inline-grid-placeholder">—</span>;

  const counts = parseGridFromText(gridText);

  const getCell = (n) => {
    const c = counts[n] ?? 0;
    return { value: c === 0 ? 'X' : String(n).repeat(c), isEmpty: c === 0 };
  };

  return (
    <div className="inline-grid-display">
      {GRID_LAYOUT.map((row, i) => (
        <div key={i} className="inline-grid-row">
          {row.map((n) => {
            const { value, isEmpty } = getCell(n);
            return (
              <span
                key={n}
                className={`inline-grid-cell ${isEmpty ? 'empty' : ''}`}
              >
                {value}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default InlineGridDisplay;
