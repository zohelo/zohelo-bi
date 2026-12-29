// The charts of the portal. They are drawn by the shared chart library of the lab, at the exact commit in package.json
// (https://github.com/rutkala-lab/spec-engine-template/tree/main/charts). Here stands only what belongs to zohelo: the
// map of Poland, the word "Polska", three texts of the guide, and the names that the portal uses.

import {
  Chart,
  FAMILY_INFO as FAMILIES,
  Legend,
  NEED_INFO as NEEDS,
  STYLE_INFO as STYLES,
  buildScene as buildSceneOf,
  legendItems as legendItemsOf,
  regionSeries,
  toTable as toTableOf,
  type ChartProps,
} from "@rutkala-lab/parts/charts";
import { POLAND } from "@rutkala-lab/parts/charts/maps/poland";

export * from "@rutkala-lab/parts/charts";
export type {
  Category as ZCategory,
  ChartData as ZChartData,
  ChartOptions as ZOptions,
  ChartProps as ZChartProps,
  ChartTable as ZTable,
  LegendItem as ZLegendItem,
  Point as ZPoint,
  Region as VoivodeshipTile,
  ScoreRow as ZScoreRow,
  Series as ZSeries,
  Unit as ZUnit,
} from "@rutkala-lab/parts/charts";
export { regionKey as geoKeyOf } from "@rutkala-lab/parts/charts";
export { Legend as ZLegend };

/** What every chart of the portal gets unless its data say otherwise. */
const own = (p: ChartProps): ChartProps => ({ map: POLAND, homeLabel: p.lang === "pl" ? "Polska" : "Poland", ...p });

export const ZChart = (props: ChartProps) => <Chart {...own(props)} />;
export const buildScene = (p: ChartProps, width: number) => buildSceneOf(own(p), width);
export const toTable = (p: ChartProps) => toTableOf(own(p));
export const legendItems = (p: ChartProps) => legendItemsOf(own(p));

/** Values by geography key for a map: `tileMapSeries({ "PL-14": 3.6, … }, "Stopa bezrobocia")`. */
export const tileMapSeries = (values: Record<string, number | null | undefined>, label: string, id?: string) =>
  regionSeries(POLAND, values, label, id);

export const VOIVODESHIP_TILES = POLAND.regions;
export const POLAND_BOX = POLAND.box;
/** In the order of the keys: where outlines touch, the picture behind the home page paints the later one on top. */
export const VOIVODESHIP_PATHS: Record<string, string> = Object.fromEntries(
  POLAND.regions.map((r): [string, string] => [r.key, r.path]).sort(([a], [b]) => a.localeCompare(b)),
);

export const FAMILY_INFO: typeof FAMILIES = {
  ...FAMILIES,
  standard: { ...FAMILIES.standard, pl: "Standard zohelo", en: "zohelo standard" },
};
export const STYLE_INFO: typeof STYLES = {
  ...STYLES,
  standard: {
    ...STYLES.standard,
    notePl: "Domyślny język zohelo: jeden wniosek na wykres, wytyczne ONS, Eurostatu i Our World in Data.",
    noteEn: "The zohelo default: one message per chart, ONS, Eurostat and Our World in Data guidance.",
  },
};
export const NEED_INFO: typeof NEEDS = {
  ...NEEDS,
  regions: { pl: "Wymaga danych dla województw.", en: "Needs voivodeship data." },
};
