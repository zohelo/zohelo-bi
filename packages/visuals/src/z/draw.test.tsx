import { describe, expect, it } from "vitest";
import {
  drawBoxplot,
  drawArea,
  drawBump,
  drawChoropleth,
  drawCombo,
  drawDotPlot,
  drawLollipop,
  drawRankingTable,
  drawStackedArea,
  drawStackedColumns,
  drawTreemap,
  boxStats,
  rankAt,
  squarify,
  surplusBase,
} from "./drawMore";
import {
  bandText,
  bulletTarget,
  drawBullet,
  drawDiverging,
  drawDumbbell,
  drawGroupedBars,
  drawRankedBars,
  drawSlope,
  drawWaterfall,
  groupColors,
} from "./drawBars";
import { drawPie, drawWaffle, drawStrip, drawFan, drawSymbolMap, drawSankey, drawKpiCard, drawSparkline, drawTable } from "./drawExtra";
import { drawScorecard, scoreRows, verdictWord } from "./drawScorecard";
import {
  contributions,
  drawAreaShare,
  drawColumns,
  drawContributions,
  drawLineBand,
  drawLineHighlight,
  drawSmallMultiples,
  fmtPp,
  heroIndex,
} from "./drawTime";
import { drawBridge, drawIbcsBars, drawIbcsColumns, drawVarianceBars, drawVarianceColumns } from "./drawVariance";
import { COL, Draw, type Ctx, type Scene } from "./scene";
import { CHART_SAMPLES } from "./samples";
import type { ChartType, ZChartProps } from "./types";

const ctx = (p: ZChartProps, W = 640): Ctx => ({ p, W, H: 240, phone: W < 480, lang: p.lang, unit: p.unit, d: new Draw() });

const DRAWS: Partial<Record<ChartType, (c: Ctx) => Scene>> = {
  "ranked-bars": drawRankedBars,
  "grouped-bars": drawGroupedBars,
  dumbbell: drawDumbbell,
  slope: drawSlope,
  "diverging-bars": drawDiverging,
  bullet: drawBullet,
  waterfall: drawWaterfall,
  area: drawArea,
  "stacked-area": drawStackedArea,
  "stacked-columns": drawStackedColumns,
  combo: drawCombo,
  bump: drawBump,
  lollipop: drawLollipop,
  "dot-plot": drawDotPlot,
  "ranking-table": drawRankingTable,
  treemap: drawTreemap,
  boxplot: drawBoxplot,
  choropleth: drawChoropleth,
  "line-band": drawLineBand,
  "line-highlight": drawLineHighlight,
  columns: drawColumns,
  contributions: drawContributions,
  "small-multiples": drawSmallMultiples,
  "area-share": drawAreaShare,
  "ibcs-columns": drawIbcsColumns,
  "ibcs-bars": drawIbcsBars,
  "variance-columns": drawVarianceColumns,
  "variance-bars": drawVarianceBars,
  bridge: drawBridge,
  pie: drawPie,
  waffle: drawWaffle,
  strip: drawStrip,
  fan: drawFan,
  "symbol-map": drawSymbolMap,
  sankey: drawSankey,
  "kpi-card": drawKpiCard,
  sparkline: drawSparkline,
  table: drawTable,
  scorecard: drawScorecard,
};

describe("draw modules lay out their sample chart", () => {
  for (const [type, draw] of Object.entries(DRAWS)) {
    it(type, () => {
      const c = ctx(CHART_SAMPLES[type as ChartType]);
      const scene = draw(c);
      expect(scene.els.length).toBeGreaterThan(0);
      expect(scene.stops.length).toBeGreaterThan(0);
      expect(scene.height).toBeGreaterThan(0);
      for (const s of scene.stops) expect([s.x, s.y].every(Number.isFinite)).toBe(true);
    });
  }
});

describe("draw helpers", () => {
  const base = CHART_SAMPLES["ranked-bars"];

  it("bars: target, band text and group colours", () => {
    expect(bulletTarget({ ...base, lang: "pl", reference: undefined, opts: { target: 5 } })).toEqual({ value: 5, label: "cel" });
    expect(bulletTarget({ ...base, reference: undefined, opts: {} })).toBeUndefined();
    expect(bandText(ctx({ ...base, lang: "en", unit: { symbol: "%", isRate: true, decimals: 1 } }), [3, 1])).toMatch(/^1\.0–3\.0\s?%$/);
    const colors = groupColors([
      { id: "a", label: "a", points: [] },
      { id: "b", label: "b", points: [] },
    ]);
    expect(colors).toEqual([COL.context, COL.series(1)]);
  });

  it("rank order, box statistics, treemap areas and the surplus level", () => {
    const s = (id: string, y: number) => ({ id, label: id, points: [{ x: "2025", y }] });
    expect([...rankAt([s("a", 1), s("b", 3)], "2025")]).toEqual([
      ["b", 1],
      ["a", 2],
    ]);
    expect(boxStats([1, 2])).toBeNull();
    expect(boxStats([1, 2, 3, 4, 100])!.med).toBe(3);
    expect(boxStats([1, 2, 3, 4, 100])!.out).toEqual([100]);
    const rects = squarify([3, 1], { x: 0, y: 0, w: 100, h: 40 });
    expect(rects.map((r) => Math.round(r.w * r.h))).toEqual([3000, 1000]);
    expect(surplusBase({ ...base, reference: undefined })).toBe(0);
  });

  it("scorecard: verdict words and one row per series", () => {
    expect(verdictWord("meets", "pl")).toBe("spełnia");
    expect(verdictWord("misses", "en")).toBe("misses");
    const p = CHART_SAMPLES.scorecard;
    expect(scoreRows(p)).toHaveLength(p.series.length);
  });

  it("time: percentage points, the hero series and folding of small components", () => {
    expect(fmtPp(null, { lang: "en", unit: base.unit })).toBe("–");
    expect(fmtPp(1.5, { lang: "en", unit: { symbol: "%", isRate: true, decimals: 1 } })).toBe("+1.5 pp");
    const series = [1, 2, 3, 4, 5, 6].map((n) => ({ id: `s${n}`, label: `s${n}`, points: [{ x: "2025", y: n }] }));
    expect(heroIndex(ctx({ ...base, highlight: "s2" }), series)).toBe(1);
    const parts = contributions({ ...base, series, total: undefined }).parts;
    expect(parts).toHaveLength(5);
    expect(parts[4]!.at("2025")).toBe(11);
  });
});
