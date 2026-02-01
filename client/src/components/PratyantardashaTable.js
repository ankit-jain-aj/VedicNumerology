import React from 'react';
import InlineGridDisplay from './InlineGridDisplay';
import './Table.css';

function PratyantardashaTable({ pratyantardashas }) {
  return (
    <div className="table-container">
      <table className="data-table pratyantardasha-table">
        <thead>
          <tr>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Planet</th>
            <th className="grid-column-header">Vedic Grid</th>
          </tr>
        </thead>
        <tbody>
          {pratyantardashas.map((p, i) => (
            <tr key={i} className={p.isCurrent ? 'current-row' : ''}>
              <td>{p.startDate}</td>
              <td>{p.endDate}</td>
              <td>{p.planet}</td>
              <td className="grid-cell-td">
                <InlineGridDisplay gridText={p.gridText} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PratyantardashaTable;
