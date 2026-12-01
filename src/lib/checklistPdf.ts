import { jsPDF } from 'jspdf';
import type { ChecklistItem } from '../data/checklists';

export interface ChecklistPdfOptions {
  businessName?: string;
  phoneDisplay?: string;
  email?: string;
  checkedTasks?: Record<string, boolean>;
  includeCheckedState?: boolean;
}

const COLORS = {
  ink: [27, 25, 34] as [number, number, number],
  muted: [119, 114, 122] as [number, number, number],
  crimson: [217, 54, 79] as [number, number, number],
  rose: [232, 93, 145] as [number, number, number],
  blush: [255, 243, 247] as [number, number, number],
  border: [236, 230, 234] as [number, number, number],
  blushBorder: [242, 213, 224] as [number, number, number],
  white: [255, 255, 255] as [number, number, number],
};

/**
 * Generates and downloads a clean, branded, multi-page printable PDF
 * for any Toronto High Service Cleaners cleaning checklist.
 */
export function downloadChecklistPdf(
  checklist: ChecklistItem,
  options: ChecklistPdfOptions = {}
): void {
  const businessName = options.businessName || 'Toronto High Service Cleaners';
  const phoneDisplay = options.phoneDisplay || '(416) 555-0194';
  const email = options.email || 'hello@torontohighservicecleaners.ca';
  const checkedTasks = options.checkedTasks || {};
  const includeCheckedState = options.includeCheckedState ?? true;

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'letter',
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 612
  const pageHeight = doc.internal.pageSize.getHeight(); // 792
  const marginX = 46;
  const contentWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 62;

  const drawHeaderBand = (isFirstPage: boolean) => {
    if (isFirstPage) {
      // Bold obsidian + crimson brand banner
      doc.setFillColor(...COLORS.ink);
      doc.rect(0, 0, pageWidth, 72, 'F');
      doc.setFillColor(...COLORS.crimson);
      doc.rect(0, 68, pageWidth, 4, 'F');

      // Mini geometric crest emblem
      const ex = marginX;
      const ey = 19;
      doc.setFillColor(...COLORS.crimson);
      doc.rect(ex, ey, 30, 30, 'F');
      doc.setFillColor(...COLORS.rose);
      doc.triangle(ex + 20, ey, ex + 30, ey, ex + 30, ey + 10, 'F');
      doc.setFillColor(...COLORS.white);
      doc.rect(ex + 6, ey + 9, 14, 3, 'F');
      doc.rect(ex + 11.5, ey + 13, 3, 11, 'F');

      // Brand title
      doc.setTextColor(...COLORS.white);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.text(businessName.toUpperCase(), marginX + 40, 33);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(235, 224, 230);
      doc.text('GREATER TORONTO AREA  |  PRINTABLE CLEANING CHECKLIST', marginX + 40, 47);

      // Contact info right-aligned
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(...COLORS.white);
      doc.text(phoneDisplay, pageWidth - marginX, 32, { align: 'right' });

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(235, 224, 230);
      doc.text(email, pageWidth - marginX, 46, { align: 'right' });
    } else {
      // Compact continuation header
      doc.setFillColor(...COLORS.blush);
      doc.rect(0, 0, pageWidth, 38, 'F');
      doc.setDrawColor(...COLORS.blushBorder);
      doc.line(0, 38, pageWidth, 38);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(...COLORS.crimson);
      doc.text(checklist.title.toUpperCase(), marginX, 24);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(...COLORS.muted);
      doc.text(businessName, pageWidth - marginX, 24, { align: 'right' });
    }
  };

  drawHeaderBand(true);

  let y = 102;

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > bottomLimit) {
      doc.addPage();
      drawHeaderBand(false);
      y = 62;
    }
  };

  // Document kicker & Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.rose);
  doc.text('STANDARD INCLUDED TASKS VS OPTIONAL EXTRAS', marginX, y);
  y += 22;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...COLORS.ink);
  doc.text(checklist.title, marginX, y);
  y += 18;

  // Summary paragraph
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...COLORS.muted);
  const summaryLines = doc.splitTextToSize(checklist.summary, contentWidth);
  doc.text(summaryLines, marginX, y);
  y += summaryLines.length * 14 + 14;

  // Thin divider
  doc.setDrawColor(...COLORS.border);
  doc.setLineWidth(1);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 18;

  // Room-by-Room Sections
  for (const section of checklist.sections) {
    ensureSpace(64);

    // Section heading bar
    doc.setFillColor(...COLORS.blush);
    doc.setDrawColor(...COLORS.blushBorder);
    doc.roundedRect(marginX, y, contentWidth, 26, 4, 4, 'FD');

    // Left crimson accent bar
    doc.setFillColor(...COLORS.crimson);
    doc.rect(marginX, y, 4, 26, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(...COLORS.ink);
    doc.text(section.area, marginX + 14, y + 17);
    y += 38;

    // Tasks
    for (const task of section.tasks) {
      const taskKey = `${section.area}:${task}`;
      const isChecked = includeCheckedState && Boolean(checkedTasks[taskKey]);
      const wrappedTask = doc.splitTextToSize(task, contentWidth - 28);
      const rowHeight = Math.max(18, wrappedTask.length * 14 + 6);

      ensureSpace(rowHeight + 6);

      // Draw crisp checkbox
      const boxX = marginX + 4;
      const boxY = y - 9;
      const boxSize = 11;

      if (isChecked) {
        doc.setFillColor(...COLORS.crimson);
        doc.setDrawColor(...COLORS.crimson);
        doc.roundedRect(boxX, boxY, boxSize, boxSize, 2, 2, 'FD');

        // White checkmark inside box
        doc.setDrawColor(...COLORS.white);
        doc.setLineWidth(1.5);
        doc.line(boxX + 2.5, boxY + 5.7, boxX + 4.7, boxY + 8.1);
        doc.line(boxX + 4.7, boxY + 8.1, boxX + 8.8, boxY + 3.1);
        doc.setLineWidth(1);
      } else {
        doc.setFillColor(...COLORS.white);
        doc.setDrawColor(...COLORS.rose);
        doc.setLineWidth(1);
        doc.roundedRect(boxX, boxY, boxSize, boxSize, 2, 2, 'FD');
      }

      // Task text
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      if (isChecked) {
        doc.setTextColor(...COLORS.muted);
      } else {
        doc.setTextColor(...COLORS.ink);
      }
      doc.text(wrappedTask, marginX + 24, y);
      y += rowHeight;
    }

    y += 10;
  }

  // Optional Extras Card
  const extrasWrapped = checklist.optionalExtras.map((extra) =>
    doc.splitTextToSize(extra, contentWidth - 40)
  );
  const extrasTextHeight = extrasWrapped.reduce(
    (sum, lines) => sum + lines.length * 14 + 4,
    0
  );
  const notesLines = doc.splitTextToSize(`Note: ${checklist.notes}`, contentWidth - 28);
  const notesHeight = notesLines.length * 13 + 12;
  const extrasCardHeight = 38 + extrasTextHeight + notesHeight + 16;

  ensureSpace(extrasCardHeight + 10);

  doc.setFillColor(...COLORS.blush);
  doc.setDrawColor(...COLORS.blushBorder);
  doc.setLineWidth(1);
  doc.roundedRect(marginX, y, contentWidth, extrasCardHeight, 6, 6, 'FD');

  let cardY = y + 22;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...COLORS.crimson);
  doc.text('Optional Extras (Selectable Add-On Services)', marginX + 14, cardY);
  cardY += 18;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.8);
  doc.setTextColor(...COLORS.ink);

  for (const lines of extrasWrapped) {
    // Small checkbox for optional extras too so users can tick add-ons they want
    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.rose);
    doc.roundedRect(marginX + 14, cardY - 8.5, 9.5, 9.5, 1.5, 1.5, 'FD');
    doc.text(lines, marginX + 30, cardY);
    cardY += lines.length * 14 + 4;
  }

  // Divider inside extras card before notes
  cardY += 4;
  doc.setDrawColor(...COLORS.blushBorder);
  doc.line(marginX + 14, cardY, pageWidth - marginX - 14, cardY);
  cardY += 15;

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.muted);
  doc.text(notesLines, marginX + 14, cardY);

  // Add consistent footer with page numbering on every page
  const totalPages = doc.getNumberOfPages();
  const dateLabel = new Date().toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(...COLORS.border);
    doc.setLineWidth(0.75);
    doc.line(marginX, pageHeight - 44, pageWidth - marginX, pageHeight - 44);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLORS.muted);
    doc.text(
      `${businessName}  |  ${phoneDisplay}  |  ${email}`,
      marginX,
      pageHeight - 28
    );
    doc.text(
      `Generated ${dateLabel}  |  Page ${p} of ${totalPages}`,
      pageWidth - marginX,
      pageHeight - 28,
      { align: 'right' }
    );
  }

  doc.save(`${checklist.slug}.pdf`);
}
