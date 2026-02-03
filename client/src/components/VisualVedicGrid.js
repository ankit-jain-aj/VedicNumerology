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

function VisualVedicGrid({ baseGrid, baseGridText, birthNumber, destinyNumber, fullNameNumber }) {
  const grid =
    baseGrid ??
    (baseGridText ? parseGridFromText(baseGridText) : EMPTY_GRID);

  const renderCell = (n) => {
    const count = grid[n] ?? 0;
    const isBirth = n === birthNumber;
    const isDestiny = n === destinyNumber;
    const isName = fullNameNumber != null && n === fullNameNumber;
    const isEmpty = count === 0;

    let cellClass = 'grid-cell';
    if (isEmpty) cellClass += ' empty';

    let content;
    if (isEmpty) {
      content = '—';
    } else {
      const digitStr = String(n);
      const parts = [];
      // Determine which highlights apply to this number
      const highlights = [];
      if (isName) highlights.push('name');
      if (isBirth) highlights.push('birth');
      if (isDestiny) highlights.push('destiny');

      // Decide on the primary highlight for ONE instance (Name Number takes precedence)
      let primaryHighlightClass = '';
      let primaryHighlightTitle = '';

      if (highlights.includes('name')) {
        if (highlights.includes('birth') && highlights.includes('destiny')) {
          primaryHighlightClass = 'birth-destiny-name';
          primaryHighlightTitle = 'Birth, Destiny & Name Number';
        } else if (highlights.includes('birth')) {
          primaryHighlightClass = 'birth-name';
          primaryHighlightTitle = 'Birth & Name Number';
        } else if (highlights.includes('destiny')) {
          primaryHighlightClass = 'destiny-name';
          primaryHighlightTitle = 'Destiny & Name Number';
        } else {
          primaryHighlightClass = 'name-number';
          primaryHighlightTitle = 'Name Number';
        }
      } else if (highlights.includes('birth') && highlights.includes('destiny')) {
        primaryHighlightClass = 'birth-and-destiny';
        primaryHighlightTitle = 'Birth & Destiny Number';
      } else if (highlights.includes('birth')) {
        primaryHighlightClass = 'birth-number';
        primaryHighlightTitle = 'Birth Number';
      } else if (highlights.includes('destiny')) {
        primaryHighlightClass = 'destiny-number';
        primaryHighlightTitle = 'Destiny Number';
      }

      // Render the digits, applying the primary highlight to only one instance
      for (let i = 0; i < count; i++) {
        if (i === 0 && primaryHighlightClass) { // Apply primary highlight to the first instance
          parts.push(
            <span key={i} className={`digit ${primaryHighlightClass}`} title={primaryHighlightTitle}>
              {digitStr}
            </span>
          );
        } else {
          parts.push(<span key={i} className="digit">{digitStr}</span>); // Other instances are plain digits
        }
      }
      content = parts;
    }

    return (
      <div key={n} className={cellClass}>
        {content}
      </div>
    );
  };

  const hasName = fullNameNumber != null;
  const allSame = hasName && birthNumber === destinyNumber && destinyNumber === fullNameNumber;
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
        {allSame ? (
          <span className="legend-item name">Birth, Destiny & Name Number</span>
        ) : birthNumber === destinyNumber && !hasName ? (
          <span className="legend-item birth">Birth & Destiny Number</span>
        ) : (
          <>
            <span className="legend-item birth">Birth Number</span>
            <span className="legend-item destiny">Destiny Number</span>
            {hasName && <span className="legend-item name">Name Number</span>}
          </>
        )}
      </div>
    </div>
  );
}

export default VisualVedicGrid;
