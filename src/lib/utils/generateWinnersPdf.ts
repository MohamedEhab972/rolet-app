import type { RamadanCustomer } from "@/lib/Types/slotTypes";
import { formatTransactionTime } from "./slotUtils";

export function generateWinnersPdf(winners: RamadanCustomer[][]) {
  const allWinners = winners.flat();
  if (allWinners.length === 0) return;

  // Dynamic import so jspdf is not bundled server-side
  import("jspdf").then(({ jsPDF }) => {
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const margin = 14;
    const colW = (pageW - margin * 2) / 2;
    const rowH = 26;
    const headerH = 36;

    // ── Header ──────────────────────────────────────────────
    doc.setFillColor(30, 58, 138); // #1E3A8A
    doc.rect(0, 0, pageW, headerH, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(212, 197, 169); // #D4C5A9
    doc.text("Ramadan Kareem — Winners", pageW / 2, 15, { align: "center" });

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    const now = new Date().toLocaleString("en-EG", { dateStyle: "long", timeStyle: "short" });
    doc.text(`Generated: ${now}`, pageW / 2, 23, { align: "center" });
    doc.text(`Total Winners: ${allWinners.length}`, pageW / 2, 30, { align: "center" });

    // ── Draw winners ─────────────────────────────────────────
    let y = headerH + 8;

    allWinners.forEach((w, i) => {
      const col = i % 2;          // 0 = left, 1 = right
      const x = margin + col * colW;

      // New row — reset Y for left column
      if (col === 0 && i !== 0) y += rowH;

      // New page check
      if (y + rowH > pageH - 10) {
        doc.addPage();
        y = 14;
      }

      // Card background
      const even = Math.floor(i / 2) % 2 === 0;
      doc.setFillColor(even ? 237 : 245, even ? 228 : 240, even ? 212 : 228);
      doc.roundedRect(x, y, colW - 3, rowH - 2, 3, 3, "F");

      // Coin badge
      doc.setFillColor(30, 58, 138);
      doc.circle(x + 10, y + rowH / 2 - 1, 7, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(6);
      doc.setTextColor(212, 197, 169);
      doc.text("COIN", x + 10, y + rowH / 2 - 3.5, { align: "center" });
      doc.setFontSize(6.5);
      doc.setTextColor(251, 191, 36); // #fbbf24
      doc.text(`#${w.coin_id}`, x + 10, y + rowH / 2 + 1.5, { align: "center" });

      // Customer info
      doc.setTextColor(30, 58, 138);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      // Truncate name if too long
      const maxNameW = colW - 26;
      const name = doc.splitTextToSize(w.customer_name, maxNameW)[0] as string;
      doc.text(name, x + 20, y + 7);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(60, 80, 140);
      doc.text(`${w.customer_phone}`, x + 20, y + 13);

      doc.setFontSize(7);
      doc.setTextColor(100, 120, 160);
      const transTime = formatTransactionTime(w.trans_time);
      doc.text(`${transTime}  |  Store #${w.store_id.trim()}`, x + 20, y + 19);
    });

    // ── Footer on last page ──────────────────────────────────
    const totalPages = doc.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      doc.setPage(p);
      doc.setFontSize(8);
      doc.setTextColor(150);
      doc.text(
        `Page ${p} of ${totalPages}`,
        pageW / 2,
        pageH - 6,
        { align: "center" }
      );
    }

    // ── Save ─────────────────────────────────────────────────
    const dateStr = new Date().toISOString().slice(0, 10);
    doc.save(`ramadan-winners-${dateStr}.pdf`);
  });
}
