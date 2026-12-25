// Writes the day's returns to a CSV file for the accountant. Used to show setup and teardown with real files.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

export interface ReturnRow {
  id: string;
  orderId: string;
  total: number;
}

export async function exportReturnsCsv(folder: string, day: string, rows: ReturnRow[]): Promise<string> {
  await mkdir(folder, { recursive: true });
  const file = path.join(folder, `returns-${day}.csv`);
  const lines = ["id,order,total", ...rows.map((r) => `${r.id},${r.orderId},${r.total}`)];
  await writeFile(file, lines.join("\n") + "\n", "utf8");
  return file;
}
