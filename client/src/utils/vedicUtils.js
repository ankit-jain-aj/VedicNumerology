/**
 * Client-side Vedic Numerology utilities (fallbacks when API data is missing)
 */

// Planet symbols (Unicode astrology glyphs)
export const PLANET_ICONS = {
  Sun: '\u2609',
  Moon: '\u263E',
  Jupiter: '\u2643',
  Rahu: '\u260A',
  Mercury: '\u263F',
  Venus: '\u2640',
  Ketu: '\u260B',
  Saturn: '\u2644',
  Mars: '\u2642',
};

export function getPlanetIcon(planetName) {
  return PLANET_ICONS[planetName] || '';
}

const GRID_LAYOUT = [
  [3, 1, 9],
  [6, 7, 5],
  [2, 8, 4],
];

function reduceToSingleDigit(n) {
  if (n === 0) return 9;
  let num = Math.abs(Math.floor(n));
  while (num > 9) {
    num = String(num)
      .split('')
      .reduce((sum, d) => sum + parseInt(d, 10), 0);
    if (num === 0) num = 9;
  }
  return num;
}

/** Compute destiny number from DOB string DD/MM/YYYY */
export function computeDestinyNumber(dobStr) {
  if (!dobStr) return null;
  const parts = dobStr.trim().split('/').map(Number);
  if (parts.length !== 3) return null;
  const [day, month, year] = parts;
  return reduceToSingleDigit(day + month + year);
}

/** Parse baseGridText into counts object. Format: "3-1-9\n6-7-5\n2-8-4" */
export function parseGridFromText(gridText) {
  const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
  if (!gridText || typeof gridText !== 'string') return counts;

  const rows = gridText.trim().split(/\r?\n/).map((r) => r.trim());
  if (rows.length !== 3) return counts;

  for (let rowIdx = 0; rowIdx < 3; rowIdx++) {
    const cells = rows[rowIdx].split('-').map((c) => c.trim());
    const layoutRow = GRID_LAYOUT[rowIdx];
    for (let colIdx = 0; colIdx < 3; colIdx++) {
      const cellNum = layoutRow[colIdx];
      const cellVal = cells[colIdx] || 'X';
      if (cellVal === 'X' || cellVal === '—') {
        counts[cellNum] = 0;
      } else {
        const firstChar = cellVal.charAt(0);
        const n = parseInt(firstChar, 10);
        if (n >= 1 && n <= 9) {
          counts[cellNum] = cellVal.length;
        }
      }
    }
  }
  return counts;
}
