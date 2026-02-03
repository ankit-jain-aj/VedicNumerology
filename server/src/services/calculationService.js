/**
 * Vedic Numerology Calculation Service
 * Orchestrates all calculations and returns structured result
 */

const {
  parseDate,
  toDate,
  getBirthNumber,
  getDestinyNumber,
  getNameNumbers,
  getMahadashas,
  getCurrentMahadasha,
  getAntardashasForMahadasha,
  getCurrentAntardasha,
  getPratyantardashas,
  getCurrentPratyantardasha,
  getPreviousBirthday,
  getBaseGridFromDOB,
  addDashaToGrid,
  formatGridAsText,
} = require('../utils/vedicCalculations');

/**
 * Parse as-of date or use today
 * @param {string|undefined} asOfDateStr - DD/MM/YYYY or undefined for today
 * @returns {Date}
 */
function getAsOfDate(asOfDateStr) {
  if (!asOfDateStr) return new Date();
  const { day, month, year } = parseDate(asOfDateStr);
  return toDate(day, month, year);
}

/**
 * Compute full Vedic Numerology report with full tree for interactive tables
 * @param {string} dobStr - Date of birth DD/MM/YYYY
 * @param {string} [asOfDateStr] - As-of date DD/MM/YYYY (default: today)
 * @param {boolean} [debug] - Include Antardasha formula breakdown for debugging
 * @param {string} [fullName] - Full name for Chaldean name number calculation
 * @returns {Object}
 */
function computeFullReport(dobStr, asOfDateStr, debug = false, fullName = '') {
  const { day, month, year } = parseDate(dobStr);
  const nameNumbers = fullName ? getNameNumbers(fullName) : null;
  const dob = toDate(day, month, year);
  const asOfDate = getAsOfDate(asOfDateStr);

  const birthNumber = getBirthNumber(day);
  const destinyNumber = getDestinyNumber(day, month, year);

  const mahadashasRaw = getMahadashas(dob, birthNumber);
  const currentMahadasha = getCurrentMahadasha(mahadashasRaw, asOfDate);

  let baseGrid = getBaseGridFromDOB(day, month, year);
  if (nameNumbers?.fullNameNumber >= 1 && nameNumbers.fullNameNumber <= 9) {
    baseGrid = { ...baseGrid };
    baseGrid[nameNumbers.fullNameNumber] = (baseGrid[nameNumbers.fullNameNumber] || 0) + 1;
  }
  const baseGridText = formatGridAsText(baseGrid);

  // Build full tree: each mahadasha with antardashas, each antardasha with pratyantardashas + grid
  const mahadashas = mahadashasRaw.map((m) => {
    const antardashas = getAntardashasForMahadasha(m, day, month, birthNumber, debug);
    const currentAntardashaForM =
      m === currentMahadasha
        ? getCurrentAntardasha(antardashas, asOfDate)
        : null;

    const antardashasWithPratyantardashas = antardashas.map((a) => {
      const previousBirthday = a.startDateObj;
      const pratyantardashasRaw = getPratyantardashas(previousBirthday, a.number);
      const currentPratyantardashaForA =
        currentAntardashaForM && a.year === currentAntardashaForM.year
          ? getCurrentPratyantardasha(pratyantardashasRaw, asOfDate)
          : null;

      const pratyantardashas = pratyantardashasRaw.map((p) => {
        const grid = addDashaToGrid(baseGrid, m.number, a.number, p.number);
        const gridText = formatGridAsText(grid);
        const gridCounts = { 1: grid[1] || 0, 2: grid[2] || 0, 3: grid[3] || 0, 4: grid[4] || 0, 5: grid[5] || 0, 6: grid[6] || 0, 7: grid[7] || 0, 8: grid[8] || 0, 9: grid[9] || 0 };
        return {
          number: p.number,
          planet: p.planet,
          startDate: p.startDateStr,
          endDate: p.endDateStr,
          days: p.days,
          isCurrent: currentPratyantardashaForA && p.startDateStr === currentPratyantardashaForA.startDateStr,
          gridText,
          gridCounts,
        };
      });

      return {
        year: a.year,
        number: a.number,
        planet: a.planet,
        startDate: a.startDate,
        endDate: a.endDate,
        isCurrent: currentAntardashaForM && a.year === currentAntardashaForM.year,
        pratyantardashas,
      };
    });

    return {
      number: m.number,
      planet: m.planet,
      startDate: formatDate(m.startDate),
      endDate: formatDate(m.endDate),
      isCurrent:
        currentMahadasha &&
        m.number === currentMahadasha.number &&
        formatDate(m.startDate) === formatDate(currentMahadasha.startDate),
      antardashas: antardashasWithPratyantardashas,
    };
  });

  const currentAntardasha = currentMahadasha
    ? getCurrentAntardasha(
        getAntardashasForMahadasha(currentMahadasha, day, month, birthNumber),
        asOfDate
      )
    : null;

  let pratyantardashas = [];
  let currentPratyantardasha = null;
  let pratyantardashaGridText = baseGridText;

  if (currentMahadasha && currentAntardasha) {
    const prevBday = getPreviousBirthday(day, month, asOfDate);
    const pratyantardashasRaw = getPratyantardashas(prevBday, currentAntardasha.number);
    currentPratyantardasha = getCurrentPratyantardasha(pratyantardashasRaw, asOfDate);
    if (currentPratyantardasha) {
      const grid = addDashaToGrid(
        baseGrid,
        currentMahadasha.number,
        currentAntardasha.number,
        currentPratyantardasha.number
      );
      pratyantardashaGridText = formatGridAsText(grid);
    }
    pratyantardashas = pratyantardashasRaw.map((p) => {
      const grid = addDashaToGrid(baseGrid, currentMahadasha.number, currentAntardasha.number, p.number);
      const gridCounts = { 1: grid[1] || 0, 2: grid[2] || 0, 3: grid[3] || 0, 4: grid[4] || 0, 5: grid[5] || 0, 6: grid[6] || 0, 7: grid[7] || 0, 8: grid[8] || 0, 9: grid[9] || 0 };
      return {
        number: p.number,
        planet: p.planet,
        startDate: p.startDateStr,
        endDate: p.endDateStr,
        days: p.days,
        isCurrent: currentPratyantardasha && p.startDateStr === currentPratyantardasha.startDateStr,
        gridText: formatGridAsText(grid),
        gridCounts,
      };
    });
  }

  const currentMahadashaData = mahadashas.find((m) => m.isCurrent);
  const topLevelAntardashas = currentMahadashaData?.antardashas || [];

  return {
    input: {
      dateOfBirth: dobStr,
      fullName: fullName || null,
      asOfDate: asOfDateStr || formatDateForOutput(asOfDate),
    },
    birthNumber,
    destinyNumber,
    nameNumbers,
    baseGrid,
    baseGridText,
    mahadashas,
    antardashas: topLevelAntardashas,
    currentMahadasha: currentMahadasha
      ? { number: currentMahadasha.number, planet: currentMahadasha.planet, endDate: formatDate(currentMahadasha.endDate) }
      : null,
    currentAntardasha: currentAntardasha
      ? { number: currentAntardasha.number, planet: currentAntardasha.planet, endDate: currentAntardasha.endDate }
      : null,
    currentPratyantardasha: currentPratyantardasha
      ? { number: currentPratyantardasha.number, planet: currentPratyantardasha.planet, endDate: currentPratyantardasha.endDateStr }
      : null,
    pratyantardashas,
    vedicGrid: {
      base: baseGridText,
      withPratyantardasha: pratyantardashaGridText,
    },
  };
}

function formatDate(date) {
  const d = date.getDate();
  const m = date.getMonth() + 1;
  const y = date.getFullYear();
  return `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;
}

function formatDateForOutput(date) {
  return formatDate(date);
}

module.exports = { computeFullReport, getAsOfDate };
