import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * Generates and downloads a PDF from the live Sanity technical datasheet
 * (or the provided default specs if Sanity has none).
 */
export function downloadDatasheetPdf(datasheetData, defaultSpecs = []) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
  const title = datasheetData?.title || 'INNOVA TECH Batch System Parameters';
  const specs =
    datasheetData?.specs && datasheetData.specs.length > 0
      ? datasheetData.specs
      : defaultSpecs;

  doc.setFontSize(10);
  doc.setTextColor(180, 120, 30);
  doc.text('INNOVA TECH  |  ENGINEERING SPECS', 40, 44);

  doc.setFontSize(20);
  doc.setTextColor(20, 30, 26);
  doc.text('Technical Data Sheet', 40, 70);

  doc.setFontSize(12);
  doc.setTextColor(90, 95, 92);
  doc.text(title, 40, 90);

  autoTable(doc, {
    startY: 110,
    head: [['Specification Category', 'Engineering Details']],
    body: specs.map((item) => [item.category || '', item.details || '']),
    styles: {
      fontSize: 9.5,
      cellPadding: 8,
      textColor: [30, 35, 32],
      valign: 'top',
    },
    headStyles: {
      fillColor: [21, 59, 46],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
    },
    columnStyles: {
      0: { cellWidth: 155, fontStyle: 'bold' },
      1: { cellWidth: 'auto' },
    },
    alternateRowStyles: {
      fillColor: [248, 246, 240],
    },
    margin: { left: 40, right: 40, bottom: 40 },
  });

  const safeName = title
    .replace(/[^a-z0-9]+/gi, '_')
    .replace(/^_+|_+$/g, '');
  doc.save(`${safeName || 'INNOVA_TECH_Specs'}.pdf`);
}
