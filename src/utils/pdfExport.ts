import { jsPDF } from 'jspdf';
import { PMITemplate } from '../data/templates';

/**
 * Exports a PMITemplate to a beautifully styled, corporate-ready PDF document.
 * Adheres to the Style Guide colors:
 * - PMI Navy Blue: #003366
 * - PMI Gold: #FFCC00
 * - PMI Slate Gray: #4A5568
 * - PMI Warm Gray: #F8FAFC
 * - PMI Charcoal: #1E293B
 */
export function exportTemplateToPdf(template: PMITemplate) {
  // Initialize standard letter size portrait PDF (8.5 x 11 inches -> 612 x 792 points)
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'letter'
  });

  const pageWidth = 612;
  const pageHeight = 792;
  const marginX = 54; // 0.75 in margin
  const printableWidth = pageWidth - (marginX * 2); // 504 pt
  const maxContentY = 720; // Bottom cutoff buffer

  let currentY = 30;

  // Draw Page 1 Main Header
  function drawPage1Header() {
    // 1. Top Decorative Bands
    doc.setFillColor('#003366'); // PMI Navy
    doc.rect(marginX, 30, printableWidth, 8, 'F');
    
    doc.setFillColor('#FFCC00'); // PMI Gold
    doc.rect(marginX, 38, printableWidth, 2, 'F');

    // 2. Subtitle flag
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor('#854D0E'); // Warm dark bronze for perfect contrast & readability
    doc.text('PMI-APPROVED PMO STANDARD TEMPLATE', marginX, 55);

    // 3. Document Title
    doc.setFont('times', 'bold');
    doc.setFontSize(22);
    doc.setTextColor('#003366');
    // Ensure title wrapping if title is very long
    const titleLines = doc.splitTextToSize(template.title, 380);
    doc.text(titleLines, marginX, 75);

    // 4. Document Code Box (Right-aligned)
    const titleHeight = titleLines.length * 24;
    const codeBoxY = 55;
    const codeBoxWidth = 85;
    const codeBoxHeight = 26;
    const codeBoxX = pageWidth - marginX - codeBoxWidth;

    doc.setDrawColor('#003366');
    doc.setLineWidth(1.5);
    doc.rect(codeBoxX, codeBoxY, codeBoxWidth, codeBoxHeight, 'S');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor('#003366');
    // Center text inside code box
    const codeTextWidth = doc.getTextWidth(template.code);
    const codeTextX = codeBoxX + ((codeBoxWidth - codeTextWidth) / 2);
    doc.text(template.code, codeTextX, codeBoxY + 17);

    // Update currentY to be below the header block
    currentY = Math.max(75 + titleHeight, codeBoxY + codeBoxHeight) + 15;
  }

  // Draw Header for page 2 and onwards
  function drawRunningHeader(pdfDoc: jsPDF) {
    pdfDoc.setFillColor('#003366');
    pdfDoc.rect(marginX, 30, printableWidth, 3, 'F');

    pdfDoc.setFont('helvetica', 'bold');
    pdfDoc.setFontSize(7.5);
    pdfDoc.setTextColor('#4A5568'); // Slate
    pdfDoc.text(`PMI GOVERNMENT STANDARDS  |  CORE CODE: ${template.code}`, marginX, 42);

    pdfDoc.setFont('times', 'italic');
    pdfDoc.setFontSize(8);
    pdfDoc.setTextColor('#003366');
    const titleText = `${template.title}`;
    const titleWidth = pdfDoc.getTextWidth(titleText);
    pdfDoc.text(titleText, pageWidth - marginX - titleWidth, 42);

    pdfDoc.setDrawColor('#E2E8F0');
    pdfDoc.setLineWidth(0.5);
    pdfDoc.line(marginX, 48, pageWidth - marginX, 48);
  }

  // Draw Page 1 header initially
  drawPage1Header();

  // Helper to safely transition pages and handle running headers
  function checkPageSpace(heightNeeded: number) {
    if (currentY + heightNeeded > maxContentY) {
      doc.addPage();
      drawRunningHeader(doc);
      currentY = 65; // Reset Y starting coordinate for inner pages
      return true;
    }
    return false;
  }

  // 1. Render Administrative Metadata Block
  checkPageSpace(100);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor('#4A5568'); // Slate
  doc.text('PROJECT ADMINISTRATIVE METADATA', marginX, currentY);
  currentY += 8;

  const metadataEntries = Object.entries(template.metadata);
  const col1Width = 140;
  const col2Width = printableWidth - col1Width; // 364 pt

  for (const [key, val] of metadataEntries) {
    const keyLines = doc.splitTextToSize(key, col1Width - 16);
    const valLines = doc.splitTextToSize(val || 'N/A', col2Width - 16);
    const textHeight = Math.max(keyLines.length * 12, valLines.length * 12);
    const rowHeight = textHeight + 12;

    checkPageSpace(rowHeight);

    // Draw background for key column
    doc.setFillColor('#F8FAFC');
    doc.rect(marginX, currentY, col1Width, rowHeight, 'F');

    // Draw cell borders
    doc.setDrawColor('#CBD5E1');
    doc.setLineWidth(0.5);
    doc.rect(marginX, currentY, col1Width, rowHeight, 'S');
    doc.rect(marginX + col1Width, currentY, col2Width, rowHeight, 'S');

    // Print Key
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor('#003366');
    doc.text(keyLines, marginX + 8, currentY + 13);

    // Print Value
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor('#1E293B');
    doc.text(valLines, marginX + col1Width + 8, currentY + 13);

    currentY += rowHeight;
  }

  // 2. Render Document Sections
  for (const sec of template.sections) {
    currentY += 15;

    // Estimate title and guidance height
    const titleText = sec.title.toUpperCase();
    const titleLines = doc.splitTextToSize(titleText, printableWidth);
    const titleHeight = titleLines.length * 14 + 10;
    
    let guidanceBoxHeight = 0;
    let guidanceLines: string[] = [];
    if (sec.guidance) {
      guidanceLines = doc.splitTextToSize(sec.guidance, printableWidth - 20);
      guidanceBoxHeight = guidanceLines.length * 11 + 12;
    }

    const neededHeaderHeight = titleHeight + guidanceBoxHeight + 15;
    checkPageSpace(neededHeaderHeight);

    // Draw Section Header
    doc.setFont('times', 'bold');
    doc.setFontSize(12);
    doc.setTextColor('#003366');
    doc.text(titleLines, marginX, currentY + 10);
    currentY += titleHeight - 5;

    // Draw gold accent bar beneath title
    doc.setFillColor('#FFCC00');
    doc.rect(marginX, currentY, printableWidth, 1.5, 'F');
    currentY += 8;

    // Draw Guidance Coaching Block
    if (sec.guidance && guidanceLines.length > 0) {
      doc.setFillColor('#F8FAFC');
      doc.rect(marginX, currentY, printableWidth, guidanceBoxHeight, 'F');
      
      doc.setDrawColor('#E2E8F0');
      doc.setLineWidth(0.5);
      doc.rect(marginX, currentY, printableWidth, guidanceBoxHeight, 'S');
      
      // Gold highlight bar on the left
      doc.setFillColor('#FFCC00');
      doc.rect(marginX, currentY, 3, guidanceBoxHeight, 'F');

      // Print Guidance Text
      doc.setFont('helvetica', 'oblique');
      doc.setFontSize(8);
      doc.setTextColor('#4A5568');
      doc.text(guidanceLines, marginX + 10, currentY + 10);
      
      currentY += guidanceBoxHeight + 10;
    }

    // Render Content Block
    if (sec.type === 'text' && sec.content) {
      const paragraphs = sec.content.split('\n');
      for (const p of paragraphs) {
        const trimmed = p.trim();
        if (!trimmed) continue;

        if (trimmed.startsWith('- ')) {
          // Render bullet points
          const bulletText = trimmed.substring(2);
          const bulletLines = doc.splitTextToSize(bulletText, printableWidth - 24);
          const bulletHeight = bulletLines.length * 12 + 4;

          checkPageSpace(bulletHeight);

          // Draw custom gold/navy bullet square
          doc.setFillColor('#003366');
          doc.rect(marginX + 8, currentY + 3, 3, 3, 'F');

          doc.setFont('times', 'normal');
          doc.setFontSize(10);
          doc.setTextColor('#1E293B');
          doc.text(bulletLines, marginX + 18, currentY + 7);

          currentY += bulletHeight;
        } else {
          // Render Paragraph
          let isBoldSubtitle = false;
          let label = '';
          let bodyValue = '';

          // Check if it's a bold-prefix description line
          if (trimmed.includes(':') && trimmed.length < 90 && !trimmed.startsWith('http') && !trimmed.startsWith('Scale')) {
            const idx = trimmed.indexOf(':');
            label = trimmed.substring(0, idx + 1);
            bodyValue = trimmed.substring(idx + 1).trim();
            isBoldSubtitle = true;
          }

          if (isBoldSubtitle) {
            const combinedText = label + ' ' + bodyValue;
            const lines = doc.splitTextToSize(combinedText, printableWidth);
            const paragraphHeight = lines.length * 13 + 6;

            checkPageSpace(paragraphHeight);

            // Print with Times Bold for the header effect
            doc.setFont('times', 'bold');
            doc.setFontSize(10);
            doc.setTextColor('#1E293B');
            doc.text(lines, marginX, currentY + 8);
            
            currentY += paragraphHeight;
          } else {
            const lines = doc.splitTextToSize(trimmed, printableWidth);
            const paragraphHeight = lines.length * 12 + 6;

            checkPageSpace(paragraphHeight);

            doc.setFont('times', 'normal');
            doc.setFontSize(9.5);
            doc.setTextColor('#1E293B');
            doc.text(lines, marginX, currentY + 8);

            currentY += paragraphHeight;
          }
        }
      }
    } else if (sec.type === 'table' && sec.tableData) {
      const table = sec.tableData;
      const headers = table.headers;
      const rows = table.rows;

      const colCount = headers.length;
      const colWidth = printableWidth / colCount;

      // Header Height calculation
      const wrappedHeaders = headers.map(h => doc.splitTextToSize(h, colWidth - 10));
      const maxHeaderLines = Math.max(...wrappedHeaders.map(l => l.length));
      const headerHeight = maxHeaderLines * 11 + 10;

      checkPageSpace(headerHeight + 20);

      // Render Table Headers
      doc.setFillColor('#003366'); // PMO Navy
      doc.rect(marginX, currentY, printableWidth, headerHeight, 'F');

      doc.setDrawColor('#CBD5E1');
      doc.setLineWidth(0.5);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor('#FFFFFF');

      for (let c = 0; c < colCount; c++) {
        const cellX = marginX + (c * colWidth);
        doc.text(wrappedHeaders[c], cellX + 6, currentY + 11);
        doc.line(cellX, currentY, cellX, currentY + headerHeight);
      }
      // Rightmost divider line
      doc.line(marginX + printableWidth, currentY, marginX + printableWidth, currentY + headerHeight);
      doc.line(marginX, currentY, marginX + printableWidth, currentY);
      doc.line(marginX, currentY + headerHeight, marginX + printableWidth, currentY + headerHeight);

      currentY += headerHeight;

      // Render Table Rows
      for (let r = 0; r < rows.length; r++) {
        const row = rows[r];
        const wrappedCells = row.map(cell => doc.splitTextToSize(cell || '', colWidth - 10));
        const maxRowLines = Math.max(...wrappedCells.map(l => l.length));
        const rowHeight = maxRowLines * 11 + 10;

        // If row goes to a new page, draw headers again
        if (checkPageSpace(rowHeight)) {
          doc.setFillColor('#003366');
          doc.rect(marginX, currentY, printableWidth, 16, 'F');
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(7.5);
          doc.setTextColor('#FFFFFF');
          for (let c = 0; c < colCount; c++) {
            const cellX = marginX + (c * colWidth);
            doc.text(headers[c], cellX + 6, currentY + 11);
          }
          currentY += 16;
        }

        // Row background striping
        doc.setFillColor(r % 2 === 0 ? '#F8FAFC' : '#FFFFFF');
        doc.rect(marginX, currentY, printableWidth, rowHeight, 'F');

        // Draw cells and borders
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor('#1E293B');

        for (let c = 0; c < colCount; c++) {
          const cellX = marginX + (c * colWidth);
          doc.text(wrappedCells[c], cellX + 6, currentY + 10);
          doc.line(cellX, currentY, cellX, currentY + rowHeight);
        }
        doc.line(marginX + printableWidth, currentY, marginX + printableWidth, currentY + rowHeight);
        doc.line(marginX, currentY + rowHeight, marginX + printableWidth, currentY + rowHeight);

        currentY += rowHeight;
      }
    }
  }

  // 3. Post-Process Page Numbers and Bottom Footer Accents
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    
    // Draw running bottom accent line in PMI Navy
    doc.setDrawColor('#E2E8F0');
    doc.setLineWidth(0.5);
    doc.line(marginX, 742, pageWidth - marginX, 742);

    // Footer Text block
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor('#64748B'); // Slate-500
    doc.text('Confidential PMI PMO Standards | Aligned with PMBOK 7 foundations and PMBOK 8-era (2026)', marginX, 755);

    // Page Number (Right-aligned)
    const pageString = `Page ${i} of ${totalPages}`;
    const pageStringWidth = doc.getTextWidth(pageString);
    doc.text(pageString, pageWidth - marginX - pageStringWidth, 755);
  }

  // Trigger browser download
  const safeProjectName = (template.metadata['Project Name'] || 'pmi_project')
    .replace(/[^a-z0-9]/gi, '_')
    .toLowerCase();
  const safeTemplateName = template.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
  
  doc.save(`${template.code}_${safeTemplateName}_${safeProjectName}.pdf`);
}
