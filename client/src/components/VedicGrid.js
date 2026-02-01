import React from 'react';
import './VedicGrid.css';

function VedicGrid({ gridText }) {
  return (
    <pre className="vedic-grid">
      {gridText}
    </pre>
  );
}

export default VedicGrid;
