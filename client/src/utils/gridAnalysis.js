/**
 * Vedic Grid Analysis - Yogas, planes, interpretation, remedies
 * Grid layout: 3-1-9 / 6-7-5 / 2-8-4
 */

const GRID_ROWS = [
  [3, 1, 9],
  [6, 7, 5],
  [2, 8, 4],
];

const GRID_COLS = [
  [3, 6, 2],
  [1, 7, 8],
  [9, 5, 4],
];

const CROSSES = [
  [9, 7, 2],
  [3, 7, 4],
];

const TRINES = [
  [3, 5, 2],
  [9, 6, 4],
  [1, 2, 4],
  [3, 8, 9],
];

const RAJ_COMBOS = [
  { nums: [1, 5, 9], name: 'Leadership Raj Yoga', desc: 'Strong leadership, authority, and achievement' },
  { nums: [1, 4, 7], name: 'Surya Raj Yoga', desc: 'Solar energy, confidence, and vitality' },
  { nums: [2, 5, 8], name: 'Chandra Raj Yoga', desc: 'Emotional depth, creativity, and intuition' },
  { nums: [3, 6, 9], name: 'Guru Raj Yoga', desc: 'Wisdom, spirituality, and higher knowledge' },
  { nums: [1, 6, 8], name: 'Dhana Raj Yoga', desc: 'Wealth and material abundance' },
  { nums: [2, 6, 9], name: 'Lakshmi Yoga', desc: 'Prosperity and blessings' },
  { nums: [3, 5, 7], name: 'Budhadi Yoga', desc: 'Intelligence, communication, and learning' },
];

const REMEDIES_BY_NUMBER = {
  1: 'Chant Surya mantra, offer water to Sun, wear Ruby (consult astrologer)',
  2: 'Chant Chandra mantra, Monday fasting, wear Pearl',
  3: 'Chant Guru mantra, Thursday charity, wear Yellow Sapphire',
  4: 'Rahu remedies, Saturday meditation, wear Hessonite',
  5: 'Chant Budh mantra, Wednesday green items, wear Emerald',
  6: 'Chant Shukra mantra, Friday white flowers, wear Diamond',
  7: 'Ketu remedies, Thursday charity, wear Cat\'s Eye',
  8: 'Chant Shani mantra, Saturday donation, wear Blue Sapphire',
  9: 'Chant Mangal mantra, Tuesday red items, wear Coral',
};

export function analyzeGrid(gridCounts) {
  const counts = { ...gridCounts };
  const present = (n) => (counts[n] || 0) > 0;

  const yogs = [];
  const planes = { rows: [], columns: [], crosses: [], trines: [] };
  const combinations = [];

  // Planes: complete rows, columns, crosses, trines
  for (const row of GRID_ROWS) {
    if (row.every(present)) {
      planes.rows.push(row.join('-'));
    }
  }
  for (const col of GRID_COLS) {
    if (col.every(present)) {
      planes.columns.push(col.join('-'));
    }
  }
  for (const cross of CROSSES) {
    if (cross.every(present)) {
      planes.crosses.push(cross.join('-'));
    }
  }
  for (const trine of TRINES) {
    if (trine.every(present)) {
      planes.trines.push(trine.join('-'));
    }
  }

  // Raj Yoga - complete rows (same as planes.rows, add as Raj)
  for (const row of GRID_ROWS) {
    if (row.every(present)) {
      const names = { '3-1-9': 'Row 3-1-9', '6-7-5': 'Row 6-7-5', '2-8-4': 'Row 2-8-4' };
      const key = row.join('-');
      yogs.push({
        type: 'Raj',
        name: `Raj Yoga (${key})`,
        meaning: 'Complete row. Auspicious planetary alignment.',
      });
    }
  }

  // Raj combos
  for (const combo of RAJ_COMBOS) {
    const match = combo.nums.every(present);
    if (match && !yogs.some((y) => y.name === combo.name)) {
      yogs.push({ type: 'Raj', name: combo.name, meaning: combo.desc });
      combinations.push(combo);
    }
  }

  // Virodhi: row/column where middle number is missing but both ends present
  const virodhiCheck = (triple) => {
    const [a, mid, b] = triple;
    if (present(a) && present(b) && !present(mid)) {
      return { pattern: `${a}-X-${b}`, missing: mid };
    }
    return null;
  };
  for (const row of GRID_ROWS) {
    const v = virodhiCheck(row);
    if (v) yogs.push({ type: 'Virodhi', name: `Virodhi (${v.pattern})`, meaning: `Middle number ${v.missing} missing in row ${row.join('-')}. Imbalance in this plane.` });
  }
  for (const col of GRID_COLS) {
    const v = virodhiCheck(col);
    if (v) yogs.push({ type: 'Virodhi', name: `Virodhi (${v.pattern})`, meaning: `Middle number ${v.missing} missing in column ${col.join('-')}. Imbalance in this plane.` });
  }

  // Vish Yoga - partial lines (1-4-7, 2-5-8, 3-6-9 conceptual lines)
  const vishLines = [[1, 4, 7], [2, 5, 8], [3, 6, 9]];
  const vishNames = ['Sun', 'Moon', 'Jupiter'];
  for (let i = 0; i < vishLines.length; i++) {
    const line = vishLines[i];
    const twoPresent = line.filter(present).length === 2;
    const onePresent = line.filter(present).length === 1;
    if (twoPresent) {
      const missing = line.find((n) => !present(n));
      yogs.push({
        type: 'Vish',
        name: `Vish Yoga (Partial ${vishNames[i]})`,
        meaning: `Imbalance: ${missing} missing from ${vishNames[i]} line.`,
      });
    }
  }

  // Repeated numbers
  const repeated = [];
  for (let i = 1; i <= 9; i++) {
    const c = counts[i] || 0;
    if (c >= 2) repeated.push({ number: i, count: c });
  }
  if (repeated.length > 0) {
    repeated.sort((a, b) => b.count - a.count);
    combinations.push({
      type: 'Repeated',
      nums: repeated.map((r) => r.number),
      desc: `Strong influence: numbers ${repeated.map((r) => `${r.number}(${r.count}x)`).join(', ')}`,
    });
  }

  const interpretation = buildInterpretation(yogs, planes);
  const remedies = buildRemedies(yogs, repeated);

  return {
    yogs,
    planes,
    combinations,
    interpretation,
    remedies,
  };
}

function buildInterpretation(yogs, planes) {
  const parts = [];

  const hasPlanes = planes.rows.length > 0 || planes.columns.length > 0 || planes.crosses.length > 0 || planes.trines.length > 0;
  if (hasPlanes) {
    const planeStrs = [];
    if (planes.rows.length) planeStrs.push(`rows ${planes.rows.join(', ')}`);
    if (planes.columns.length) planeStrs.push(`columns ${planes.columns.join(', ')}`);
    if (planes.crosses.length) planeStrs.push(`crosses ${planes.crosses.join(', ')}`);
    if (planes.trines.length) planeStrs.push(`trines ${planes.trines.join(', ')}`);
    parts.push(`Complete planes present: ${planeStrs.join('; ')}. These indicate strong planetary support in those directions.`);
  }

  const raj = yogs.filter((y) => y.type === 'Raj');
  if (raj.length > 0 && !hasPlanes) {
    parts.push(`Raj Yogas (${raj.map((r) => r.name).join(', ')}) indicate auspicious planetary support during this period.`);
  } else if (raj.length > 0) {
    parts.push(`Raj Yogas enhance the favorable energies of the complete planes.`);
  }

  const vish = yogs.filter((y) => y.type === 'Vish');
  if (vish.length > 0) {
    parts.push(`Vish Yoga(s) suggest areas needing balance. Focus on harmonizing through awareness and remedies.`);
  }

  const virodhi = yogs.filter((y) => y.type === 'Virodhi');
  if (virodhi.length > 0) {
    parts.push(`Virodhi combinations (middle number missing in row/column) may bring occasional conflicts. Practice patience and use remedies.`);
  }

  if (parts.length === 0) {
    parts.push('This grid shows a balanced distribution. Focus on the dominant numbers and their planetary significances for guidance during this period.');
  }

  return parts.join(' ');
}

function buildRemedies(yogs, repeated) {
  const remedies = [];

  const vish = yogs.filter((y) => y.type === 'Vish');
  for (const v of vish) {
    const numMatch = v.name.match(/\d+/g);
    if (numMatch) {
      const n = parseInt(numMatch[numMatch.length - 1], 10);
      remedies.push({ for: v.name, remedy: REMEDIES_BY_NUMBER[n] || 'Consult a numerologist.' });
    }
  }

  const virodhi = yogs.filter((y) => y.type === 'Virodhi');
  for (const v of virodhi) {
    const numMatch = v.meaning.match(/Middle number (\d)/);
    const mid = numMatch ? parseInt(numMatch[1], 10) : null;
    remedies.push({
      for: v.name,
      remedy: mid ? REMEDIES_BY_NUMBER[mid] : 'Meditation, chanting of related mantras, and charity on related weekdays.',
    });
  }

  if (repeated.length > 0 && repeated[0].count >= 2) {
    const n = repeated[0].number;
    remedies.push({ for: `Strong ${n}`, remedy: (REMEDIES_BY_NUMBER[n] || 'Balance through opposite.') + ' Do not overdo; excess can create imbalance.' });
  }

  if (remedies.length === 0) {
    remedies.push({ for: 'General', remedy: 'Maintain balance. Charity, meditation, and positive intent support all numbers.' });
  }

  return remedies;
}
