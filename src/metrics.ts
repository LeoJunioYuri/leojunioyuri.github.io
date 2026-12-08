import type { Lang } from "@/consts";
import data from "@/data/brendi-metrics.json";

/**
 * MetaAds headline numbers, formatted for display.
 *
 * src/data/brendi-metrics.json holds rounded-down floors refreshed by
 * scripts/fetch-brendi-metrics.mjs (Metabase public card) in the
 * "Update /life data" workflow.
 */

/** Cumulative media managed. The card's table only starts in Nov 2025, so it
 *  can't be derived there — kept as a manual floor. Measured 2026-12-08:
 *  R$2.2M before Nov 2025 (weekly v2 table) + R$6.3M since = R$8.5M. */
const MEDIA_MILLIONS = 8;

/** Restaurants advertising in a month. Manual floor, same ruler as the resume:
 *  3,917 stores with ad spend in Nov 2026 (first week of Oct 2024: 6). */
const MONTHLY_ADVERTISERS = { pt: "quase 4.000", en: "almost 4,000" };
const FIRST_RESTAURANTS = 6;

/** First month building MetaAds (Career: "Oct 2024 — present"). */
const START = { year: 2024, month: 10 };

function monthsBuilding(now = new Date()) {
  return (now.getFullYear() - START.year) * 12 + (now.getMonth() + 1 - START.month);
}

export function metrics(lang: Lang) {
  const n = (v: number) => v.toLocaleString(lang === "pt" ? "pt-BR" : "en");
  return {
    restaurants: `${n(data.restaurants)}+`,
    active: `${n(data.active)}+`,
    media: `R$${MEDIA_MILLIONS}M+`,
    sales: `R$${data.salesMillions}M+`,
    monthly:
      data.monthlyThousands >= 1000
        ? `R$${(data.monthlyThousands / 1000).toLocaleString(lang === "pt" ? "pt-BR" : "en", { maximumFractionDigits: 1 })}M+`
        : `R$${data.monthlyThousands}k+`,
    months: String(monthsBuilding()),
    monthlyAdvertisers: MONTHLY_ADVERTISERS[lang === "pt" ? "pt" : "en"],
    firstRestaurants: String(FIRST_RESTAURANTS),
  };
}
