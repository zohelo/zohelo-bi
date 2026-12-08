// Shared types and validators of zohelo-bi: the published files (contract v1 and v2), dashboards and yardsticks.

/** A row of the measure catalogue (gold.dim_measure). */
export type CatalogRow = {
  measure_key: string;
  source_system: string;
  block_id: string;
  block_name: string | null;
  measure_name: string | null;
  unit_key: string | null;
  first_date: string | null;
  last_date: string | null;
  series: number | null;
  points: number | null;
  areas: number | null;
  activated: boolean;
  status: string;
};

export * from "./dashboardsV3";
export * from "./yardsticks";
export {
  validateCatalog,
  validateKpiLatest,
  validateTopics,
  validateCalendarV2,
  validateCatalogV2,
  validateLatestV2,
  validateSeriesV2,
  validateStatusV2,
  seriesPeriods,
  V2_FLAGS,
  type CatalogDomain,
  type CatalogKpi,
  type CatalogKpiDimension,
  type CatalogLicence,
  type CatalogSource,
  type CatalogUnit,
  type KpiLatest,
  type KpiLatestValue,
  type PublishedCatalog,
  type PublishedTopics,
  type CalendarV2Release,
  type CatalogV2Dimension,
  type CatalogV2Domain,
  type PublishedStatusV2,
  type StatusV2Source,
  type CatalogV2Geography,
  type CatalogV2Kpi,
  type CatalogV2Member,
  type CatalogV2Unit,
  type LatestV2Value,
  type PublishedCalendarV2,
  type PublishedCatalogV2,
  type PublishedLatestV2,
  type PublishedSeriesV2,
  type SeriesV2Entry,
  type V2Aggregation,
  type V2Frequency,
  type V2GeoLevel,
  type V2Polarity,
  type V2Status,
  type TopicEntry,
  type TopicHeadline,
  type TopicPeriod,
  type TopicPeriodKey,
  type TopicRelease,
  type TopicSignals,
  type TopicTrend,
} from "./published";
export { checkSchema, type JsonSchema } from "./schema";
export { rowsToXlsx, type XlsxCell } from "./xlsx";
