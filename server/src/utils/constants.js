/**
 * Vedic Numerology Constants
 * Central definitions for planet mapping and grid layout
 */

// Planet names by number (1-9)
const PLANET_NAMES = {
  1: 'Sun',
  2: 'Moon',
  3: 'Jupiter',
  4: 'Rahu',
  5: 'Mercury',
  6: 'Venus',
  7: 'Ketu',
  8: 'Saturn',
  9: 'Mars',
};

// Weekday to number mapping (for Antardasha)
// Sunday=1, Monday=2, Tuesday=9, Wednesday=5, Thursday=3, Friday=6, Saturday=8
const WEEKDAY_NUMBERS = {
  0: 1,   // Sunday
  1: 2,   // Monday
  2: 9,   // Tuesday
  3: 5,   // Wednesday
  4: 3,   // Thursday
  5: 6,   // Friday
  6: 8,   // Saturday
};

// Pratyantardasha durations in days (total = 365)
const PRATYANTARDASHA_DAYS = {
  1: 8,   // Sun
  2: 16,  // Moon
  3: 24,  // Jupiter
  4: 32,  // Rahu
  5: 41,  // Mercury
  6: 49,  // Venus
  7: 57,  // Ketu
  8: 65,  // Saturn
  9: 73,  // Mars
};

// Vedic Grid layout (3x3)
// 3-1-9
// 6-7-5
// 2-8-4
const GRID_LAYOUT = [
  [3, 1, 9],
  [6, 7, 5],
  [2, 8, 4],
];

module.exports = {
  PLANET_NAMES,
  WEEKDAY_NUMBERS,
  PRATYANTARDASHA_DAYS,
  GRID_LAYOUT,
};
