import React from 'react';
import { parseGridFromText } from '../utils/vedicUtils';
import './VisualVedicGrid.css';

// Vedic Grid layout: 3-1-9 / 6-7-5 / 2-8-4
const GRID_LAYOUT = [
  [3, 1, 9],
  [6, 7, 5],
  [2, 8, 4],
];

const EMPTY_GRID = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };

function VisualVedicGrid({ baseGrid, baseGridText, birthNumber, destinyNumber }) {
  const grid =
    baseGrid ??
    (baseGridText ? parseGridFromText(baseGridText) : EMPTY_GRID);

  const renderCell = (n) => {
    const count = grid[n] ?? 0;
    const isBirth = n === birthNumber;
    const isDestiny = n === destinyNumber;
    const isEmpty = count === 0;

    let cellClass = 'grid-cell';
    if (isEmpty) cellClass += ' empty';

    let content;
    if (isEmpty) {
      content = '—';
    } else {
      const digitStr = String(n);
      const parts = [];
      for (let i = 0; i < count; i++) {
        const spanClass = isBirth && isDestiny ? 'digit birth-and-destiny' : isBirth ? 'digit birth-number' : isDestiny ? 'digit destiny-number' : '';
        parts.push(
          spanClass ? (
            <span key={i} className={spanClass} title={isBirth ? 'Birth Number' : 'Destiny Number'}>
              {digitStr}
            </span>
          ) : (
            digitStr
          )
        );
      }
      content = parts;
    }

    return (
      <div key={n} className={cellClass}>
        {content}
      </div>
    );
  };

  return (
    <div className="visual-vedic-grid">
      <div className="grid-container">
        {GRID_LAYOUT.map((row, rowIdx) => (
          <div key={rowIdx} className="grid-row">
            {row.map(renderCell)}
          </div>
        ))}
      </div>
      <div className="grid-legend">
        {birthNumber === destinyNumber ? (
          <span className="legend-item birth">Birth & Destiny Number</span>
        ) : (
          <>
            <span className="legend-item birth">Birth Number</span>
            <span className="legend-item destiny">Destiny Number</span>
          </>
        )}
      </div>
    </div>
  );
}

export default VisualVedicGrid;
