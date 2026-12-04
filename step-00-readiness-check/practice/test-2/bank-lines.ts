export type BankLine = { date: string; description: string; amount: number; currency?: string };
export type MonthlyTotal = { month: string; total: number; count: number };

function parseCsvLine(line: string): string[] {
  const out: string[] = []; let cur = "", q = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') { if (q && line[i + 1] === '"') { cur += '"'; i++; } else q = !q; }
    else if (ch === "," && !q) { out.push(cur.trim()); cur = ""; }
    else cur += ch;
  }
  out.push(cur.trim()); return out;
}

export function parseBankLines(csv: string): BankLine[] {
  const lines = csv.replace(/\r\n/g, "\n").split("\n").filter((l) => l.trim());
  if (!lines.length) return [];
  const h = parseCsvLine(lines[0]).map((x) => x.toLowerCase());
  const i = (n: string) => h.indexOf(n), di = i("date"), si = i("description"), ai = i("amount"), ci = i("currency");
  if (di < 0 || si < 0 || ai < 0) throw new Error("CSV must include date, description, and amount columns");
  return lines.slice(1).map((line) => {
    const c = parseCsvLine(line), amount = Number.parseFloat((c[ai] ?? "").replace(/[^0-9.+-]/g, ""));
    if (!Number.isFinite(amount)) throw new Error(`Invalid amount: "${c[ai] ?? ""}"`);
    return { date: c[di] ?? "", description: c[si] ?? "", amount, currency: ci >= 0 ? c[ci] : undefined };
  });
}

export function totalByMonth(lines: BankLine[]): MonthlyTotal[] {
  const map = new Map<string, MonthlyTotal>();
  for (const line of lines) {
    const month = line.date.slice(0, 7);
    if (!/^\d{4}-\d{2}$/.test(month)) throw new Error(`Invalid date: "${line.date}"`);
    const e = map.get(month) ?? { month, total: 0, count: 0 };
    e.total = Math.round((e.total + line.amount) * 100) / 100; e.count++; map.set(month, e);
  }
  return [...map.values()].sort((a, b) => a.month.localeCompare(b.month));
}
export function totalsFromCsv(csv: string): MonthlyTotal[] {
  return totalByMonth(parseBankLines(csv));
}
