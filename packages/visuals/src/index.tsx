// The charts of the portal. They are drawn by the shared chart library of the lab, at the exact commit in package.json
// (https://github.com/rutkala-lab/spec-engine-template/tree/main/charts). Here stands only what belongs to zohelo: the
// map of Poland, the word "Polska", three texts of the guide, and the names that the portal uses.

import {
  Chart,
  Legend,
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

export { POLAND_BOX, VOIVODESHIP_PATHS, VOIVODESHIP_TILES } from "./outlines";

export { FAMILY_INFO, NEED_INFO, STYLE_INFO } from "./words";
