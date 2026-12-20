import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * Generates and downloads a Produce Processing & Applications Guide PDF
 * from the provided list of application documents (live Sanity or fallback).
 */
export function downloadApplicationsPdf(apps = [], filename = 'INNOVA_TECH_Applications_Guide.pdf') {
  if (!Array.isArray(apps) || apps.length === 0) return;

  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });

  doc.setFontSize(10);
  doc.setTextColor(180, 120, 30);
  doc.text('INNOVA TECH  |  PRODUCE PROCESSING & APPLICATIONS GUIDE', 40, 44);

  doc.setFontSize(19);
  doc.setTextColor(20, 30, 26);
  doc.text('Applications & Crop Drying Guide', 40, 68);

  doc.setFontSize(10.5);
  doc.setTextColor(90, 95, 92);
  doc.text(
    `Total Produce Included: ${apps.length}  |  Generated: ${new Date().toLocaleDateString()}`,
    40,
    86
  );

  autoTable(doc, {
    startY: 104,
    head: [['Crop / Produce', 'Category', 'Moisture', 'Shelf Life', 'Possible Products & Benefits']],
    body: apps.map((app) => {
      const moisture =
        app.moistureBefore != null && app.moistureAfter != null
          ? `${app.moistureBefore}% -> ${app.moistureAfter}%`
          : '-';
      const shelf =
        app.shelfBefore && app.shelfAfter ? `${app.shelfBefore} -> ${app.shelfAfter}` : '-';
      const products = Array.isArray(app.products) && app.products.length > 0
        ? `Products: ${app.products.join(', ')}`
        : '';
      const benefits = Array.isArray(app.benefits) && app.benefits.length > 0
        ? `Benefits: ${app.benefits.join(', ')}`
        : '';
      const details = [app.description, products, benefits].filter(Boolean).join('\n');

      return [app.title || '', app.category || '', moisture, shelf, details];
    }),
    styles: {
      fontSize: 8.5,
      cellPadding: 6,
      textColor: [30, 35, 32],
      valign: 'top',
    },
    headStyles: {
      fillColor: [21, 59, 46],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
    },
    columnStyles: {
      0: { cellWidth: 82, fontStyle: 'bold' },
      1: { cellWidth: 74 },
      2: { cellWidth: 66 },
      3: { cellWidth: 84 },
      4: { cellWidth: 'auto' },
    },
    alternateRowStyles: {
      fillColor: [248, 246, 240],
    },
    margin: { left: 40, right: 40, bottom: 40 },
  });

  doc.save(filename);
}
