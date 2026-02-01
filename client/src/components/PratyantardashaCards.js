import React from 'react';
import DashaHighlightGrid from './DashaHighlightGrid';
import './PratyantardashaCards.css';

function PratyantardashaCards({
  pratyantardashas,
  mahadashaNumber,
  antardashaNumber,
  baseGrid,
}) {
  return (
    <div className="pratyantardasha-cards-wrapper">
      <div className="pratyantardasha-cards">
        {pratyantardashas.map((p, i) => (
          <div
            key={i}
            className={`pratyantardasha-card ${p.isCurrent ? 'current-card' : ''}`}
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
            />
            </div>
          </div>
        ))}
      </div>
      <div className="pratyantardasha-legend">
        <span className="legend-item mahadasha">■ Mahadasha</span>
        <span className="legend-item antardasha">■ Antardasha</span>
        <span className="legend-item pratyantardasha">■ Pratyantardasha</span>
      </div>
    </div>
  );
}

export default PratyantardashaCards;
