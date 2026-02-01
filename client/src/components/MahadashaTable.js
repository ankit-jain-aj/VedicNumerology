import React, { useState, useMemo, useEffect } from 'react';
import './Table.css';

const CYCLE_SIZE = 9;
const MAX_CYCLES = 2;

function parseDdMmYyyy(str) {
  if (!str) return null;
  const parts = str.split('/').map(Number);
  if (parts.length !== 3) return null;
  return new Date(parts[2], parts[1] - 1, parts[0]);
}

function getAgeInYears(dob, asOf) {
  if (!dob || !asOf) return 0;
  const ageMs = asOf.getTime() - dob.getTime();
  return Math.floor(ageMs / (365.25 * 24 * 60 * 60 * 1000));
}

function MahadashaTable({ mahadashas, selectedMahadasha, onSelectMahadasha, asOfDate, dateOfBirth }) {
  const limitedMahadashas = useMemo(() => {
    if (!mahadashas?.length) return [];
    return mahadashas.slice(0, CYCLE_SIZE * MAX_CYCLES);
  }, [mahadashas]);

  const defaultCycle = useMemo(() => {
    const dob = parseDdMmYyyy(dateOfBirth);
    const asOf = parseDdMmYyyy(asOfDate);
    const age = getAgeInYears(dob, asOf);
    return age < 45 ? 0 : 1;
  }, [dateOfBirth, asOfDate]);

  const [cycleIndex, setCycleIndex] = useState(defaultCycle);

  useEffect(() => {
    setCycleIndex(defaultCycle);
  }, [defaultCycle, dateOfBirth]);

  const displayMahadashas = useMemo(() => {
    if (!limitedMahadashas?.length) return [];
    const start = cycleIndex * CYCLE_SIZE;
    return limitedMahadashas.slice(start, start + CYCLE_SIZE);
  }, [limitedMahadashas, cycleIndex]);

  const isSelected = (m) =>
    selectedMahadasha &&
    m.startDate === selectedMahadasha.startDate &&
    m.planet === selectedMahadasha.planet;

  const isPast = (m) => {
    if (!asOfDate) return false;
    const end = parseDdMmYyyy(m.endDate);
    const asOf = parseDdMmYyyy(asOfDate);
    return end && asOf && end < asOf;
  };

  const isFuture = (m) => {
    if (!asOfDate) return false;
    const start = parseDdMmYyyy(m.startDate);
    const asOf = parseDdMmYyyy(asOfDate);
    return start && asOf && start > asOf;
  };

  return (
    <div className="mahadasha-table-wrap">
      <div className="mahadasha-cycle-nav">
        <button
          type="button"
          className="cycle-nav-btn"
          onClick={() => setCycleIndex(0)}
          disabled={cycleIndex === 0}
        >
          ← Cycle 1
        </button>
        <span className="cycle-label">
          Cycle {cycleIndex + 1} (Years {cycleIndex * 45 + 1}–{(cycleIndex + 1) * 45} from DOB)
        </span>
        <button
          type="button"
          className="cycle-nav-btn"
          onClick={() => setCycleIndex(1)}
          disabled={cycleIndex >= 1}
        >
          Cycle 2 →
        </button>
      </div>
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
          {displayMahadashas.map((m) => (
            <tr
              key={`${m.startDate}-${m.planet}`}
              className={`clickable-row ${m.isCurrent ? 'current-row' : ''} ${isPast(m) ? 'past-row' : ''} ${isFuture(m) ? 'future-row' : ''} ${isSelected(m) ? 'selected-row' : ''}`}
              onClick={() => onSelectMahadasha(m)}
            >
              <td>{m.startDate}</td>
              <td>{m.endDate}</td>
              <td>{m.planet} ({m.number} {m.number === 1 ? 'year' : 'years'})</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
}

export default MahadashaTable;
