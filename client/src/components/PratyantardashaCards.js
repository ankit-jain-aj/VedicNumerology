import React from 'react';
import DashaHighlightGrid from './DashaHighlightGrid';
import './PratyantardashaCards.css';

function PratyantardashaCards({
  pratyantardashas,
  mahadashaNumber,
  antardashaNumber,
  baseGrid,
  fullNameNumber,
  selectedPratya,
  onSelectPratya,
}) {
  return (
    <div className="pratyantardasha-cards-wrapper">
      <p className="pratyantardasha-hint">Click a grid card to view its analysis below.</p>
      <div className="pratyantardasha-cards">
        {pratyantardashas.map((p, i) => {
          const isSelected = selectedPratya && selectedPratya.planet === p.planet && selectedPratya.startDate === p.startDate;
          return (
          <div
            key={i}
            role="button"
            tabIndex={0}
            onClick={() => onSelectPratya && onSelectPratya(p)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelectPratya?.(p); } }}
            className={`pratyantardasha-card ${p.isCurrent ? 'current-card' : ''} ${isSelected ? 'selected-card' : ''}`}
          >
            <div className="card-header">
              <span className="card-planet">{p.planet}</span>
              <span className="card-days">{p.days} days</span>
              <span className="card-dates">
                {p.startDate} – {p.endDate}
              </span>
            </div>
            <div className="card-grid">
            <DashaHighlightGrid
              gridText={p.gridText}
              gridCounts={p.gridCounts}
              baseGrid={baseGrid}
              mahadashaNumber={mahadashaNumber}
              antardashaNumber={antardashaNumber}
              pratyantardashaNumber={p.number}
              fullNameNumber={fullNameNumber}
            />
            </div>
          </div>
        ); })}
      </div>
      <div className="pratyantardasha-legend">
        <span className="legend-item mahadasha">■ Mahadasha</span>
        <span className="legend-item antardasha">■ Antardasha</span>
        <span className="legend-item pratyantardasha">■ Pratyantardasha</span>
        {fullNameNumber != null && <span className="legend-item name-number">■ Name Number</span>}
      </div>
    </div>
  );
}

export default PratyantardashaCards;
