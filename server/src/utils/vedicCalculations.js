/**
 * Vedic Numerology Calculation Utilities
 * Modular functions for birth number, mahadasha, antardasha, pratyantardasha, and grid
 */

const {
  PLANET_NAMES,
  WEEKDAY_NUMBERS,
  PRATYANTARDASHA_DAYS,
  GRID_LAYOUT,
} = require('./constants');

/**
 * Reduce a number to single digit using Vedic reduction
 * @param {number} n - Number to reduce
 * @returns {number} Single digit 1-9 (0 becomes 9 in some contexts, but birth number never 0)
 */
function reduceToSingleDigit(n) {
  if (n === 0) return 9;
  let num = Math.abs(Math.floor(n));
  while (num > 9) {
    num = String(num).split('').reduce((sum, d) => sum + parseInt(d, 10), 0);
    if (num === 0) num = 9;
  }
  return num;
}

/**
 * Calculate Birth Number from date of birth (day of month)
 * @param {number} day - Day of birth (1-31)
 * @returns {number} Birth number (1-9)
 */
function getBirthNumber(day) {
  return reduceToSingleDigit(day);
}

/**
 * Calculate Destiny Number from full date of birth (day + month + year)
 * @param {number} day
 * @param {number} month
 * @param {number} year
 * @returns {number} Destiny number (1-9)
 */
function getDestinyNumber(day, month, year) {
  const sum = day + month + year;
  return reduceToSingleDigit(sum);
}

/**
 * Parse date string DD/MM/YYYY
 * @param {string} dateStr
 * @returns {{day: number, month: number, year: number}}
 */
function parseDate(dateStr) {
  const parts = dateStr.trim().split('/').map((p) => parseInt(p, 10));
  if (parts.length !== 3) throw new Error('Invalid date format. Use DD/MM/YYYY');
  const [day, month, year] = parts;
  if (!day || !month || !year || day < 1 || day > 31 || month < 1 || month > 12 || year < 1900 || year > 2100) {
    throw new Error('Invalid date');
  }
  return { day, month, year };
}

/**
 * Create a Date object from day, month, year (1-indexed month)
 * @param {number} day
 * @param {number} month - 1-12
 * @param {number} year
 * @returns {Date}
 */
function toDate(day, month, year) {
  return new Date(year, month - 1, day);
}

/**
 * Format date as DD/MM/YYYY
 * @param {Date} date
 * @returns {string}
 */
function formatDate(date) {
  const d = date.getDate();
  const m = date.getMonth() + 1;
  const y = date.getFullYear();
  return `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;
}

/**
 * Add years to a date
 * @param {Date} date
 * @param {number} years
 * @returns {Date}
 */
function addYears(date, years) {
  const result = new Date(date);
  result.setFullYear(result.getFullYear() + years);
  return result;
}

/**
 * Add days to a date
 * @param {Date} date
 * @param {number} days
 * @returns {Date}
 */
function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Get birthday date in a specific year
 * @param {number} birthDay
 * @param {number} birthMonth
 * @param {number} year
 * @returns {Date}
 */
function getBirthdayInYear(birthDay, birthMonth, year) {
  return new Date(year, birthMonth - 1, birthDay);
}

/**
 * Get weekday number for a date (0=Sun -> 1, 1=Mon -> 2, etc.)
 * @param {Date} date
 * @returns {number}
 */
function getWeekdayNumber(date) {
  return WEEKDAY_NUMBERS[date.getDay()];
}

/**
 * Get previous birthday before asOfDate
 * @param {number} birthDay
 * @param {number} birthMonth
 * @param {Date} asOfDate
 * @returns {Date}
 */
function getPreviousBirthday(birthDay, birthMonth, asOfDate) {
  const thisYearBday = new Date(asOfDate.getFullYear(), birthMonth - 1, birthDay);
  if (asOfDate >= thisYearBday) return thisYearBday;
  return new Date(asOfDate.getFullYear() - 1, birthMonth - 1, birthDay);
}

/**
 * Generate Mahadasha sequence
 * Starts from birth number, each period = number years, up to age 100
 * @param {Date} dob - Date of birth
 * @param {number} birthNumber
 * @returns {Array<{number: number, planet: string, startDate: Date, endDate: Date}>}
 */
function getMahadashas(dob, birthNumber) {
  const mahadashas = [];
  let currentDate = new Date(dob);
  const endLimit = addYears(dob, 100);
  let seqNum = birthNumber;

  while (currentDate < endLimit) {
    const duration = seqNum;
    const startDate = new Date(currentDate);
    const endDate = addYears(currentDate, duration);
    mahadashas.push({
      number: seqNum,
      planet: PLANET_NAMES[seqNum],
      startDate,
      endDate,
      startDateStr: formatDate(startDate),
      endDateStr: formatDate(endDate),
    });
    currentDate = endDate;
    seqNum = (seqNum % 9) + 1;
  }

  return mahadashas;
}

/**
 * Get current Mahadasha for a given date
 * @param {Array} mahadashas
 * @param {Date} asOfDate
 * @returns {Object|null}
 */
function getCurrentMahadasha(mahadashas, asOfDate) {
  for (const m of mahadashas) {
    if (asOfDate >= m.startDate && asOfDate < m.endDate) return m;
  }
  return mahadashas[mahadashas.length - 1] || null;
}

const WEEKDAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/**
 * Calculate Antardasha for a given year
 * Formula: (last 2 digits of year + birth month + birth number + weekday of previous birthday) -> single digit
 * "Previous birthday" = last birthday before end of that year (birthday that occurred during that year)
 * @param {number} year
 * @param {number} birthDay
 * @param {number} birthMonth
 * @param {number} birthNumber
 * @returns {number} Antardasha number 1-9
 */
function getAntardashaForYear(year, birthDay, birthMonth, birthNumber) {
  const endOfYear = new Date(year, 11, 31);
  const prevBday = getPreviousBirthday(birthDay, birthMonth, endOfYear);
  const weekdayNum = getWeekdayNumber(prevBday);
  const yearLastTwo = year % 100;
  const sum = yearLastTwo + birthMonth + birthNumber + weekdayNum;
  return reduceToSingleDigit(sum);
}

/**
 * Get Antardasha formula breakdown for debugging
 * @param {number} year
 * @param {number} birthDay
 * @param {number} birthMonth
 * @param {number} birthNumber
 * @returns {Object} Debug breakdown
 */
function getAntardashaForYearDebug(year, birthDay, birthMonth, birthNumber) {
  const endOfYear = new Date(year, 11, 31);
  const prevBday = getPreviousBirthday(birthDay, birthMonth, endOfYear);
  const weekdayNum = getWeekdayNumber(prevBday);
  const yearLastTwo = year % 100;
  const sum = yearLastTwo + birthMonth + birthNumber + weekdayNum;
  const reducedDigit = reduceToSingleDigit(sum);
  return {
    year,
    yearLastTwo,
    birthMonth,
    birthNumber,
    prevBdayStr: formatDate(prevBday),
    prevBdayWeekday: WEEKDAY_NAMES[prevBday.getDay()],
    weekdayNum,
    sum,
    reducedDigit,
    planet: PLANET_NAMES[reducedDigit],
  };
}

/**
 * Generate Antardasha table for current Mahadasha (year-wise, one row per year)
 * Each Antardasha period is from one birthday to the next birthday (DOB anniversary to DOB anniversary)
 * Start date = birthday, End date = day before next birthday
 * @param {Object} currentMahadasha
 * @param {number} birthDay
 * @param {number} birthMonth
 * @param {number} birthNumber
 * @param {boolean} [includeDebug] - Add formula breakdown to each row for debugging
 * @returns {Array<{year: number, number: number, planet: string, startDate: string, endDate: string, debug?: Object}>}
 */
function getAntardashasForMahadasha(currentMahadasha, birthDay, birthMonth, birthNumber, includeDebug = false) {
  const antardashas = [];
  const mahaStart = currentMahadasha.startDate;
  const mahaEnd = currentMahadasha.endDate;
  const startYear = mahaStart.getFullYear();
  const endYear = mahaEnd.getFullYear();

  for (let y = startYear; y <= endYear; y++) {
    const antardashaNum = getAntardashaForYear(y, birthDay, birthMonth, birthNumber);
    const birthdayStart = getBirthdayInYear(birthDay, birthMonth, y);
    const nextBirthday = getBirthdayInYear(birthDay, birthMonth, y + 1);
    const birthdayEnd = addDays(nextBirthday, -1); // day before next birthday

    const periodStart = mahaStart > birthdayStart ? mahaStart : birthdayStart;
    const periodEnd = mahaEnd < birthdayEnd ? mahaEnd : birthdayEnd;

    if (periodStart <= periodEnd) {
      const entry = {
        year: y,
        number: antardashaNum,
        planet: PLANET_NAMES[antardashaNum],
        startDate: formatDate(periodStart),
        endDate: formatDate(periodEnd),
        startDateObj: periodStart,
      };
      if (includeDebug) {
        entry.debug = getAntardashaForYearDebug(y, birthDay, birthMonth, birthNumber);
      }
      antardashas.push(entry);
    }
  }
  return antardashas;
}

/**
 * Get current Antardasha (period that contains asOfDate)
 * Antardashas have startDate/endDate as formatted strings; we need to parse for comparison
 * @param {Array} antardashas - each has { year, startDate, endDate, ... }
 * @param {Date} asOfDate
 * @returns {Object|null}
 */
function getCurrentAntardasha(antardashas, asOfDate) {
  const asOfTime = asOfDate.getTime();
  for (const a of antardashas) {
    const [startD, startM, startY] = a.startDate.split('/').map(Number);
    const [endD, endM, endY] = a.endDate.split('/').map(Number);
    const start = new Date(startY, startM - 1, startD).getTime();
    const end = new Date(endY, endM - 1, endD, 23, 59, 59).getTime();
    if (asOfTime >= start && asOfTime <= end) return a;
  }
  return antardashas.find(a => a.year === asOfDate.getFullYear()) || null;
}

/**
 * Generate Pratyantardasha periods
 * Starts from previous birthday, begins with Antardasha number, uses fixed durations
 * @param {Date} previousBirthday
 * @param {number} antardashaNumber
 * @returns {Array<{number: number, planet: string, startDate: Date, endDate: Date, days: number}>}
 */
function getPratyantardashas(previousBirthday, antardashaNumber) {
  const periods = [];
  let currentDate = new Date(previousBirthday);
  let seqNum = antardashaNumber;

  for (let i = 0; i < 9; i++) {
    const days = PRATYANTARDASHA_DAYS[seqNum];
    const startDate = new Date(currentDate);
    const endDate = addDays(currentDate, days - 1);
    periods.push({
      number: seqNum,
      planet: PLANET_NAMES[seqNum],
      startDate,
      endDate,
      days,
      startDateStr: formatDate(startDate),
      endDateStr: formatDate(endDate),
    });
    currentDate = addDays(endDate, 1);
    seqNum = (seqNum % 9) + 1;
  }

  return periods;
}

/**
 * Get current Pratyantardasha
 * @param {Array} pratyantardashas
 * @param {Date} asOfDate
 * @returns {Object|null}
 */
function getCurrentPratyantardasha(pratyantardashas, asOfDate) {
  const asOfTime = asOfDate.getTime();
  for (const p of pratyantardashas) {
    const startTime = p.startDate.getTime();
    const endTime = new Date(p.endDate.getFullYear(), p.endDate.getMonth(), p.endDate.getDate(), 23, 59, 59).getTime();
    if (asOfTime >= startTime && asOfTime <= endTime) return p;
  }
  return null;
}

/**
 * Build base Vedic grid from DOB digits
 * Year: only last 2 digits (no century). e.g. 1980 -> 8, 0 (0 excluded by filter)
 * Always includes birth number and destiny number (even if not in raw digits)
 * @param {number} day
 * @param {number} month
 * @param {number} year
 * @returns {Object} Grid counts keyed by cell number (1-9)
 */
function getBaseGridFromDOB(day, month, year) {
  const yearLastTwo = year % 100;
  const digits = [
    ...String(day).split('').map(Number).filter(d => d >= 1 && d <= 9),
    ...String(month).split('').map(Number).filter(d => d >= 1 && d <= 9),
    ...String(yearLastTwo).split('').map(Number).filter(d => d >= 1 && d <= 9),
  ];
  const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
  for (const d of digits) {
    if (d >= 1 && d <= 9) counts[d]++;
  }
  // Birth number: add only if not already in digits (e.g. day 7 → birth 7, already have 7 from day)
  // Destiny number: always add 1 (e.g. 7/10/1980: 8 from year + destiny 8 = two 8s)
  const birthNumber = getBirthNumber(day);
  const destinyNumber = getDestinyNumber(day, month, year);
  if (birthNumber >= 1 && birthNumber <= 9 && counts[birthNumber] === 0) counts[birthNumber]++;
  if (destinyNumber >= 1 && destinyNumber <= 9) counts[destinyNumber]++;
  return counts;
}

/**
 * Add Mahadasha, Antardasha, Pratyantardasha to grid
 * Do not double-add if Antardasha = Pratyantardasha
 * @param {Object} baseCounts
 * @param {number} mahadashaNum
 * @param {number} antardashaNum
 * @param {number} pratyantardashaNum
 * @returns {Object}
 */
function addDashaToGrid(baseCounts, mahadashaNum, antardashaNum, pratyantardashaNum) {
  const counts = { ...baseCounts };
  counts[mahadashaNum] = (counts[mahadashaNum] || 0) + 1;
  if (antardashaNum === pratyantardashaNum) {
    counts[antardashaNum] = (counts[antardashaNum] || 0) + 1;
  } else {
    counts[antardashaNum] = (counts[antardashaNum] || 0) + 1;
    counts[pratyantardashaNum] = (counts[pratyantardashaNum] || 0) + 1;
  }
  return counts;
}

/**
 * Chaldean numerology letter-to-number mapping (1-8, 9 is sacred/unused)
 * 1: A,I,J,Q,Y | 2: B,K,R | 3: C,G,L,S | 4: D,M,T | 5: E,H,N,X | 6: U,V,W | 7: O,Z | 8: F,P
 */
const CHALDEAN_MAP = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8,
};

/**
 * Calculate Chaldean name number from a string (letters only, case-insensitive)
 * @param {string} name - Name or part of name
 * @returns {number|null} Single digit 1-9, or null if no valid letters
 */
function getChaldeanNameNumber(name) {
  if (!name || typeof name !== 'string') return null;
  let sum = 0;
  for (const char of name.toUpperCase()) {
    const val = CHALDEAN_MAP[char];
    if (val) sum += val;
  }
  if (sum === 0) return null;
  return reduceToSingleDigit(sum);
}

/**
 * Get name numbers for first name, last name, and full name (Chaldean)
 * @param {string} fullName - Full name as entered
 * @returns {{firstName: string, lastName: string, firstNameNumber: number|null, lastNameNumber: number|null, fullNameNumber: number|null}}
 */
function getNameNumbers(fullName) {
  const trimmed = (fullName || '').trim();
  const words = trimmed.split(/\s+/).filter(Boolean);
  const firstName = words[0] || '';
  const lastName = words.length > 1 ? words[words.length - 1] : '';
  return {
    firstName,
    lastName,
    firstNameNumber: firstName ? getChaldeanNameNumber(firstName) : null,
    lastNameNumber: lastName && lastName !== firstName ? getChaldeanNameNumber(lastName) : null,
    fullNameNumber: trimmed ? getChaldeanNameNumber(trimmed) : null,
  };
}

/**
 * Format grid as plain text
 * Layout: 3-1-9 / 6-7-5 / 2-8-4
 * Numbers repeated if count > 1, X if absent
 * @param {Object} counts - Grid counts keyed by 1-9
 * @returns {string}
 */
function formatGridAsText(counts) {
  const cell = (n) => {
    const c = counts[n] || 0;
    if (c === 0) return 'X';
    return String(n).repeat(c);
  };
  const rows = GRID_LAYOUT.map(row => row.map(cell).join('-'));
  return rows.join('\n');
}

module.exports = {
  reduceToSingleDigit,
  getBirthNumber,
  getDestinyNumber,
  getNameNumbers,
  parseDate,
  toDate,
  formatDate,
  addYears,
  addDays,
  getWeekdayNumber,
  getPreviousBirthday,
  getMahadashas,
  getCurrentMahadasha,
  getAntardashaForYear,
  getAntardashaForYearDebug,
  getAntardashasForMahadasha,
  getCurrentAntardasha,
  getPratyantardashas,
  getCurrentPratyantardasha,
  getBaseGridFromDOB,
  addDashaToGrid,
  formatGridAsText,
};