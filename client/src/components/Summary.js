import React from 'react';
import VisualVedicGrid from './VisualVedicGrid';
import { computeDestinyNumber, parseGridFromText, getPlanetIcon } from '../utils/vedicUtils';
import './Summary.css';

function Summary({ report }) {
  const destinyNumber =
    report.destinyNumber ?? computeDestinyNumber(report.input?.dateOfBirth);
  const baseGrid =
    report.baseGrid ??
    (report.vedicGrid?.base ? parseGridFromText(report.vedicGrid.base) : null);

  const currentMaha = report.currentMahadasha;
  const currentAnta = report.currentAntardasha;
  const currentPratya = report.currentPratyantardasha;

  const mahaEndDate =
    report.mahadashas?.find((m) => m.isCurrent)?.endDate ??
    currentMaha?.endDate;
  const antaEndDate =
    report.antardashas?.find((a) => a.isCurrent)?.endDate ??
    currentAnta?.endDate ??
    report.mahadashas?.find((m) => m.isCurrent)?.antardashas?.find((a) => a.isCurrent)?.endDate;
  const currentAntardashas = report.antardashas ?? report.mahadashas?.find((m) => m.isCurrent)?.antardashas ?? [];
  const nestedPratyas = currentAntardashas.find((a) => a.isCurrent)?.pratyantardashas ?? [];
  const pratyaEndDate =
    report.pratyantardashas?.find((p) => p.isCurrent)?.endDate ??
    nestedPratyas.find((p) => p.isCurrent)?.endDate ??
    currentPratya?.endDate;

  return (
    <section className="summary-section">
      <h2>Summary</h2>
      <div className="summary-layout">
        <div className="summary-column summary-left">
          <div className="summary-item">
            <span className="summary-label">Date of Birth</span>
            <span className="summary-value">{report.input?.dateOfBirth}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Birth Number</span>
            <span className="summary-value">{report.birthNumber}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Destiny Number</span>
            <span className="summary-value">{destinyNumber ?? '—'}</span>
          </div>
          {report.nameNumbers && report.input?.fullName && (
            <>
              <div className="summary-item">
                <span className="summary-label">Name Number (First Name)</span>
                <span className="summary-value">
                  {report.nameNumbers.firstNameNumber != null ? `${report.nameNumbers.firstName} → ${report.nameNumbers.firstNameNumber}` : '—'}
                </span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Name Number (Last Name)</span>
                <span className="summary-value">
                  {report.nameNumbers.lastNameNumber != null ? `${report.nameNumbers.lastName} → ${report.nameNumbers.lastNameNumber}` : '—'}
                </span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Name Number (Full Name)</span>
                <span className="summary-value">
                  {report.nameNumbers.fullNameNumber != null ? `${report.input.fullName} → ${report.nameNumbers.fullNameNumber}` : '—'}
                </span>
              </div>
            </>
          )}
        </div>
        <div className="summary-column summary-center">
          <div className="summary-item">
            <span className="summary-label">Current Mahadasha</span>
            <span className="summary-value">
              {currentMaha ? (
                <>
                  <span className="summary-planet-icon" title={currentMaha.planet}>{getPlanetIcon(currentMaha.planet)}</span>
                  {currentMaha.planet}{' '}
                  <span className="summary-until">(until {mahaEndDate ?? '—'})</span>
                </>
              ) : (
                '—'
              )}
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Current Antardasha</span>
            <span className="summary-value">
              {currentAnta ? (
                <>
                  <span className="summary-planet-icon" title={currentAnta.planet}>{getPlanetIcon(currentAnta.planet)}</span>
                  {currentAnta.planet}{' '}
                  <span className="summary-until">(until {antaEndDate ?? '—'})</span>
                </>
              ) : (
                '—'
              )}
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Current Pratyantardasha</span>
            <span className="summary-value">
              {currentPratya ? (
                <>
                  <span className="summary-planet-icon" title={currentPratya.planet}>{getPlanetIcon(currentPratya.planet)}</span>
                  {currentPratya.planet}{' '}
                  <span className="summary-until">(until {pratyaEndDate ?? '—'})</span>
                </>
              ) : (
                '—'
              )}
            </span>
          </div>
        </div>
        <div className="summary-column summary-grid-col">
          <span className="summary-label">Base Vedic Grid</span>
          <VisualVedicGrid
            baseGrid={baseGrid}
            baseGridText={report.vedicGrid?.base}
            birthNumber={report.birthNumber}
            destinyNumber={destinyNumber}
            fullNameNumber={report.nameNumbers?.fullNameNumber}
          />
        </div>
      </div>
    </section>
  );
}

export default Summary;
