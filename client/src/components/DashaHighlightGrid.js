import React from 'react';
import { parseGridFromText } from '../utils/vedicUtils';
import './DashaHighlightGrid.css';

const GRID_LAYOUT = [
  [3, 1, 9],
  [6, 7, 5],
  [2, 8, 4],
];

const EMPTY_GRID = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };

function DashaHighlightGrid({
  gridText,
  gridCounts,
  baseGrid,
  mahadashaNumber,
  antardashaNumber,
  pratyantardashaNumber,
  fullNameNumber,
}) {
  const grid = gridCounts && typeof gridCounts === 'object'
    ? { ...EMPTY_GRID, ...gridCounts }
    : (gridText ? parseGridFromText(gridText) : EMPTY_GRID);
  const base = baseGrid && typeof baseGrid === 'object'
    ? { ...EMPTY_GRID, ...baseGrid }
    : null;

  const renderCell = (n) => {
    const count = grid[n] ?? 0;
    const baseCount = base ? (base[n] ?? 0) : count;
    const isEmpty = count === 0;
    const isNameNumber = fullNameNumber != null && n === fullNameNumber;

    const digitStr = String(n);
    const addOrder = [];
    if (n === mahadashaNumber) addOrder.push('mahadasha');
    if (n === antardashaNumber) addOrder.push('antardasha');
    if (n === pratyantardashaNumber && n !== antardashaNumber) addOrder.push('pratyantardasha');

    let content;
    if (isEmpty) {
      content = 'X';
    } else if (!base || addOrder.length === 0) {
      const parts = [];
      for (let i = 0; i < count; i++) {
        const nameClass = isNameNumber && i === 0 ? ' name-number-dasha' : '';
        parts.push(<span key={i} className={`digit${nameClass}`}>{digitStr}</span>);
      }
      content = parts;
    } else {
      const parts = [];
      for (let i = 0; i < baseCount; i++) {
        const nameClass = isNameNumber && i === 0 ? ' name-number-dasha' : '';
        parts.push(<span key={`b-${i}`} className={`digit base${nameClass}`}>{digitStr}</span>);
      }
      addOrder.forEach((type, idx) => {
        parts.push(
          <span key={`a-${idx}`} className={`digit ${type}`}>{digitStr}</span>
        );
      });
      content = parts;
    }

    const cellClass = ['grid-cell', isEmpty && 'empty'].filter(Boolean).join(' ');

    return (
      <div key={n} className={cellClass}>
        {content}
      </div>
    );
  };

  return (
    <div className="dasha-highlight-grid">
      <div className="grid-container">
        {GRID_LAYOUT.map((row, rowIdx) => (
          <div key={rowIdx} className="grid-row">
            {row.map(renderCell)}
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashaHighlightGrid;
