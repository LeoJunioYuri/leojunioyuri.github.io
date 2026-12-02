import { writeFileSync } from "node:fs";

// Reads the home hero chart series from a Metabase *public* card (card 27853,
// "[PÚBLICO] Site leojunioyuri — série mensal de lojas ativas (arredondada)"):
// one row per month since Feb/2026 with the average weekly active stores,
// rounded down to 10 in the card's SQL, so raw figures never leave Metabase.
// Earlier months (V1+V2) are frozen in src/components/HeroChart.astro.
// Set METABASE_CHART_URL (…/api/public/card/<uuid>/query/json) as a secret.

const { METABASE_CHART_URL } = process.env;
if (!METABASE_CHART_URL) {
  console.error("Missing METABASE_CHART_URL.");
  process.exit(1);
}

const res = await fetch(METABASE_CHART_URL);
if (!res.ok) throw new Error(`Metabase responded ${res.status}`);
const rows = await res.json();

if (!Array.isArray(rows) || rows.length === 0 || rows.length > 120) {
  throw new Error(`Unexpected row count: ${rows?.length}`);
}

// Refuse anything that isn't a rounded floor, so a card edit can't leak
// exact numbers onto the site.
const months = rows.map((row) => {
  const extra = Object.keys(row).filter((k) => k !== "month" && k !== "active_stores");
  if (extra.length) throw new Error(`Unexpected columns: ${extra.join(", ")}`);
  const { month, active_stores: active } = row;
  if (typeof month !== "string" || !/^20\d\d-(0[1-9]|1[0-2])$/.test(month) || month < "2026-02") {
    throw new Error(`Unexpected month: ${month}`);
  }
  if (!Number.isInteger(active) || active < 0 || active % 10 !== 0) {
    throw new Error(`Unexpected value for ${month}: ${active}`);
  }
  return { month, active };
});

for (let i = 1; i < months.length; i++) {
  if (months[i].month <= months[i - 1].month) throw new Error("Months out of order.");
}

writeFileSync(
  new URL("../src/data/brendi-chart.json", import.meta.url),
  JSON.stringify({ months }, null, 2) + "\n",
);
console.log(`Wrote ${months.length} months of hero chart data.`);
