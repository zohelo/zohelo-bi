/**
 * The lowest and highest value an indicator can have. The forecast's range knows no limits, so it can reach values that
 * do not exist, such as a poverty rate below zero. This file goes away once the lab's statistics take a lower and an
 * upper limit.
 *
 * The unit of the catalogue decides where it can. "pct", "pct_gdp" and "mln_ncu" also carry changes and balances, which
 * can be negative, so for them the indicators are named one by one. An indicator that is not covered has no limits.
 */
import type { Kpi } from "../../data";

export type Limits = { min: number; max: number };

const SHARE: Limits = { min: 0, max: 100 };
const NOT_NEGATIVE: Limits = { min: 0, max: Infinity };

const BY_UNIT: Record<string, Limits> = {
  ...Object.fromEntries(["pct_population", "pct_labour_force", "gini_0_100"].map((u) => [u, SHARE])),
  ...Object.fromEntries(
    (
      "persons incidents drafts farms waiting_lists bed_places overnight_stays pln pln_per_m2 pln_per_unit thousand_pln " +
      "ha_per_holding m2_per_person persons_per_room years children_per_woman index_eu27_100 index_2020_100"
    )
      .split(" ")
      .map((u) => [u, NOT_NEGATIVE]),
  ),
};

const BY_KPI: Record<string, Limits> = {
  capacity_utilisation: SHARE,
  groundwater_nitrate_above_50_share: SHARE,
  job_vacancy_rate: SHARE,
  recycling_rate: SHARE,
  registered_unemployment: SHARE,
  surface_water_good_status_share: SHARE,
  gdp_nominal: NOT_NEGATIVE,
  gerd_gdp: NOT_NEGATIVE,
  gfcf_rate: NOT_NEGATIVE,
  gg_debt_gdp: NOT_NEGATIVE,
  old_age_dependency: NOT_NEGATIVE,
  social_spending_gdp: NOT_NEGATIVE,
};

export function limitsOf(kpi: Pick<Kpi, "kpi_key" | "unit_key">): Limits {
  return BY_KPI[kpi.kpi_key] ?? BY_UNIT[kpi.unit_key] ?? { min: -Infinity, max: Infinity };
}
