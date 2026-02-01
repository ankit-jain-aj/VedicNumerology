/**
 * PDF Generation Service
 * Creates server-side PDF export of Vedic Numerology report
 */

const { PDFDocument, StandardFonts } = require('pdf-lib');

/**
 * Generate PDF buffer from report data
 * @param {Object} report - Full calculation report
 * @returns {Promise<Buffer>}
 */
async function generatePdf(report) {
  const doc = await PDFDocument.create();
  const helvetica = await doc.embedFont(StandardFonts.Helvetica);
  const helveticaBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const helveticaOblique = await doc.embedFont(StandardFonts.HelveticaOblique);

  let page = doc.addPage([612, 792]);
  const margin = 50;
  let y = page.getHeight() - margin;
  const lineHeight = 14;

  const addText = (text, font = helvetica, size = 10, bold = false) => {
    if (y < margin + 50) {
      page = doc.addPage([612, 792]);
      y = page.getHeight() - margin;
    }
    const f = bold ? helveticaBold : font;
    page.drawText(text, { x: margin, y, size, font: f });
    y -= lineHeight;
  };

  addText('Vedic Numerology Report', helveticaBold, 22);
  y -= 10;

  addText(`Date of Birth: ${report.input.dateOfBirth}`);
  addText(`As-of Date: ${report.input.asOfDate}`);
  addText(`Birth Number: ${report.birthNumber}`);
  addText(`Destiny Number: ${report.destinyNumber}`);
  y -= 10;

  addText('Mahadasha Table', helveticaBold, 14);
  addText('Start Date  | End Date    | Planet', helvetica, 9);
  addText('------------|-------------|--------', helvetica, 9);
  for (const m of report.mahadashas) {
    const marker = m.isCurrent ? ' *' : '';
    addText(`${m.startDate} | ${m.endDate} | ${m.planet}${marker}`, helvetica, 9);
  }
  y -= 10;

  const currentM = report.mahadashas?.find((m) => m.isCurrent);
  const antardashas = currentM?.antardashas || [];
  if (antardashas.length > 0) {
    addText('Antardasha Table (Current Mahadasha)', helveticaBold, 14);
    addText('Start Date  | End Date    | Planet', helvetica, 9);
    addText('------------|-------------|-------', helvetica, 9);
    for (const a of antardashas) {
      const marker = a.isCurrent ? ' *' : '';
      addText(`${a.startDate || '—'} | ${a.endDate || '—'} | ${a.planet}${marker}`, helvetica, 9);
    }
    y -= 10;

    const currentA = antardashas.find((a) => a.isCurrent);
    const pratyantardashas = currentA?.pratyantardashas || report.pratyantardashas || [];
    if (pratyantardashas.length > 0) {
      addText('Pratyantardasha Table (Current Antardasha)', helveticaBold, 14);
      addText('Start Date  | End Date    | Planet   | Vedic Grid', helvetica, 9);
      addText('------------|-------------|----------|-----------', helvetica, 9);
      for (const p of pratyantardashas) {
        const marker = p.isCurrent ? ' *' : '';
        const grid = (p.gridText || '').replace(/\n/g, ' ');
        addText(`${p.startDate} | ${p.endDate} | ${p.planet} | ${grid}${marker}`, helvetica, 9);
      }
      y -= 10;
    }
  }

  addText('Vedic Grid (Base - from DOB)', helveticaBold, 14);
  report.vedicGrid.base.split('\n').forEach((line) => addText(line, helvetica, 10));
  y -= 5;

  addText('Vedic Grid (with Pratyantardasha)', helveticaBold, 14);
  report.vedicGrid.withPratyantardasha.split('\n').forEach((line) => addText(line, helvetica, 10));
  y -= 10;

  addText('* indicates current period', helveticaOblique, 8);

  return Buffer.from(await doc.save());
}

module.exports = { generatePdf };
