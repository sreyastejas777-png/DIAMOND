import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * Generates and downloads a branded Product Datasheet PDF for a single product
 * using live Sanity product data.
 */
export function downloadProductPdf(product) {
  if (!product) return;

  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 40;
  let y = 44;

  // Header
  doc.setFontSize(10);
  doc.setTextColor(180, 120, 30);
  doc.text(
    `INNOVA TECH  |  ${(product.tagline || 'PRODUCT DATASHEET').toUpperCase()}`,
    margin,
    y
  );

  y += 24;
  doc.setFontSize(22);
  doc.setTextColor(20, 30, 26);
  doc.text(product.name || 'Product Datasheet', margin, y);

  y += 18;
  doc.setFontSize(10);
  doc.setTextColor(90, 95, 92);
  doc.text(
    `Generated: ${new Date().toLocaleDateString()}${product.price ? `  |  Starting Price: ${product.price}` : ''}`,
    margin,
    y
  );

  if (product.desc) {
    y += 20;
    doc.setFontSize(10.5);
    doc.setTextColor(45, 50, 48);
    const descLines = doc.splitTextToSize(product.desc, pageWidth - margin * 2);
    doc.text(descLines, margin, y);
    y += descLines.length * 14 + 6;
  } else {
    y += 16;
  }

  // Highlights table
  const summaryRows = [
    ['Capacity', product.capacity || '-'],
    ['Energy Rating', product.energy || '-'],
    ['Ideal Room Sizing', product.sizing || '-'],
  ];
  if (product.price) summaryRows.push(['Starting Price', product.price]);
  if (product.warranty) summaryRows.push(['Warranty', product.warranty]);

  autoTable(doc, {
    startY: y,
    head: [['Overview', 'Details']],
    body: summaryRows,
    styles: { fontSize: 9.5, cellPadding: 6, textColor: [30, 35, 32], valign: 'top' },
    headStyles: { fillColor: [21, 59, 46], textColor: [255, 255, 255], fontStyle: 'bold' },
    columnStyles: { 0: { cellWidth: 150, fontStyle: 'bold' }, 1: { cellWidth: 'auto' } },
    alternateRowStyles: { fillColor: [248, 246, 240] },
    margin: { left: margin, right: margin },
  });

  y = doc.lastAutoTable.finalY + 14;

  // Key Hardware Specifications
  if (Array.isArray(product.specs) && product.specs.length > 0) {
    autoTable(doc, {
      startY: y,
      head: [['Key Hardware Specifications']],
      body: product.specs.map((spec) => [spec]),
      styles: { fontSize: 9.5, cellPadding: 6, textColor: [30, 35, 32] },
      headStyles: { fillColor: [21, 59, 46], textColor: [255, 255, 255], fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [248, 246, 240] },
      margin: { left: margin, right: margin },
    });
    y = doc.lastAutoTable.finalY + 14;
  }

  // Detailed Technical Specifications
  if (Array.isArray(product.detailedSpecs) && product.detailedSpecs.length > 0) {
    autoTable(doc, {
      startY: y,
      head: [['Technical Specification', 'Value']],
      body: product.detailedSpecs.map((item) => [item.label || '-', item.value || '-']),
      styles: { fontSize: 9.5, cellPadding: 6, textColor: [30, 35, 32], valign: 'top' },
      headStyles: { fillColor: [21, 59, 46], textColor: [255, 255, 255], fontStyle: 'bold' },
      columnStyles: { 0: { cellWidth: 170, fontStyle: 'bold' }, 1: { cellWidth: 'auto' } },
      alternateRowStyles: { fillColor: [248, 246, 240] },
      margin: { left: margin, right: margin },
    });
    y = doc.lastAutoTable.finalY + 14;
  }

  // Features & Use Cases
  if (Array.isArray(product.features) && product.features.length > 0) {
    autoTable(doc, {
      startY: y,
      head: [['Key Design Advantages']],
      body: product.features.map((f) => [f]),
      styles: { fontSize: 9.5, cellPadding: 6, textColor: [30, 35, 32] },
      headStyles: { fillColor: [21, 59, 46], textColor: [255, 255, 255], fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [248, 246, 240] },
      margin: { left: margin, right: margin },
    });
    y = doc.lastAutoTable.finalY + 14;
  }

  if (Array.isArray(product.useCases) && product.useCases.length > 0) {
    autoTable(doc, {
      startY: y,
      head: [['Ideal Sizing & Use Cases']],
      body: product.useCases.map((u) => [u]),
      styles: { fontSize: 9.5, cellPadding: 6, textColor: [30, 35, 32] },
      headStyles: { fillColor: [21, 59, 46], textColor: [255, 255, 255], fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [248, 246, 240] },
      margin: { left: margin, right: margin, bottom: 40 },
    });
  }

  const safeName = (product.name || 'Product')
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '_');
  doc.save(`INNOVA_TECH_${safeName}_Datasheet.pdf`);
}
