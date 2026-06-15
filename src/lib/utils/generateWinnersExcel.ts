import type { RamadanCustomer } from "@/lib/Types/slotTypes";

export function generateWinnersExcel(winners: RamadanCustomer[][]) {
  const allWinners = winners.flat();
  if (allWinners.length === 0) return;

  import("xlsx").then((XLSX) => {
    const rows = allWinners.map((w, i) => ({
      "#": i + 1,
      "Employee ID": w.coin_id,
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);
    worksheet["!cols"] = [{ wch: 5 }, { wch: 15 }];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Winners");

    const dateStr = new Date().toISOString().slice(0, 10);
    XLSX.writeFile(workbook, `winners-${dateStr}.xlsx`);
  });
}
