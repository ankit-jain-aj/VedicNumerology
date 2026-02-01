import React, { useState, useMemo, useEffect } from 'react';
import MahadashaTable from './MahadashaTable';
import AntardashaTable from './AntardashaTable';
import PratyantardashaCards from './PratyantardashaCards';
import CollapsibleSection from './CollapsibleSection';
import { parseGridFromText } from '../utils/vedicUtils';
import './ReportDisplay.css';

function ReportDisplay({ report }) {
  const [selectedMahadasha, setSelectedMahadasha] = useState(null);
  const [selectedAntardasha, setSelectedAntardasha] = useState(null);

  useEffect(() => {
    setSelectedMahadasha(null);
    setSelectedAntardasha(null);
  }, [report?.input?.dateOfBirth]);

  const displayMahadasha = selectedMahadasha || report.mahadashas?.find((m) => m.isCurrent) || report.mahadashas?.[0];
  const displayAntardashas = useMemo(() => {
    const nested = displayMahadasha?.antardashas;
    if (nested?.length) return nested;
    return report.antardashas || [];
  }, [displayMahadasha, report.antardashas]);

  const displayAntardasha =
    selectedAntardasha && displayAntardashas.some((a) => a.year === selectedAntardasha.year && a.planet === selectedAntardasha.planet)
      ? selectedAntardasha
      : displayAntardashas.find((a) => a.isCurrent) || displayAntardashas[0];
  const displayPratyantardashas =
    displayAntardasha?.pratyantardashas || report.pratyantardashas || [];

  const handleSelectMahadasha = (m) => {
    setSelectedMahadasha(m);
    setSelectedAntardasha(null);
  };

  const handleSelectAntardasha = (a) => {
    setSelectedAntardasha(a);
  };

  return (
    <div className="report-display">
      <CollapsibleSection title="Mahadasha & Antardasha" defaultOpen={true}>
        <div className="tables-row">
          <div className="table-panel">
            <h3 className="table-panel-title">Mahadasha</h3>
            <MahadashaTable
              mahadashas={report.mahadashas}
              selectedMahadasha={selectedMahadasha}
              onSelectMahadasha={handleSelectMahadasha}
              asOfDate={report.input?.asOfDate}
              dateOfBirth={report.input?.dateOfBirth}
            />
          </div>
          {displayAntardashas.length > 0 && (
            <div className="table-panel antardasha-panel">
              <h3 className="table-panel-title">
                Antardasha {displayMahadasha ? `(${displayMahadasha.planet})` : ''}
              </h3>
              <AntardashaTable
                antardashas={displayAntardashas}
                selectedAntardasha={selectedAntardasha}
                onSelectAntardasha={handleSelectAntardasha}
                asOfDate={report.input?.asOfDate}
              />
            </div>
          )}
        </div>
      </CollapsibleSection>

      {displayPratyantardashas.length > 0 && (
        <CollapsibleSection
          title={`Pratyantardasha ${displayAntardasha ? `(${displayAntardasha.planet}, ${displayAntardasha.year})` : ''}`}
          defaultOpen={true}
        >
          <PratyantardashaCards
            pratyantardashas={displayPratyantardashas}
            mahadashaNumber={displayMahadasha?.number}
            antardashaNumber={displayAntardasha?.number}
            baseGrid={report.baseGrid ?? (report.vedicGrid?.base ? parseGridFromText(report.vedicGrid.base) : null)}
          />
        </CollapsibleSection>
      )}
    </div>
  );
}

export default ReportDisplay;
