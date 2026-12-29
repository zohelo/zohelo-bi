import { describe, expect, it } from "vitest";
import * as lab from "@rutkala-lab/parts/charts";
import { CHART_SAMPLES, EXTRA_VARIANT_SAMPLES, VARIANT_SAMPLES } from "./samples";
import { FAMILY_INFO, NEED_INFO, VOIVODESHIP_PATHS, buildScene, legendItems, tileMapSeries, toTable, type ZChartProps } from "./index";

// The drawings themselves are tested in the lab. Here: what the portal adds, and that the version it names fits.
describe("the charts of the portal", () => {
  const map: ZChartProps = {
    type: "choropleth",
    lang: "pl",
    unit: { symbol: "%", isRate: true, decimals: 1 },
    ariaLabel: "Bezrobocie",
    series: [tileMapSeries({ "PL-14": 3.6, "PL-24": 3.9 }, "Stopa bezrobocia")],
  };

  it("draws the map of Poland without being told", () => {
    expect(() => lab.toTable(map)).toThrow(/map/);
    expect(toTable(map).rows).toHaveLength(16);
    expect(buildScene(map, 640).stops).toHaveLength(16);
    expect(legendItems(map).length).toBeGreaterThan(1);
  });

  it("lists the outlines in the order of their keys", () => {
    const keys = Object.keys(VOIVODESHIP_PATHS);
    expect(keys).toHaveLength(16);
    expect(keys).toEqual([...keys].sort());
  });

  it("names the country in a scorecard", () => {
    const s = CHART_SAMPLES.scorecard;
    expect(toTable({ ...s, lang: "pl" }).columns).toContain("Polska");
    expect(toTable({ ...s, lang: "en" }).columns).toContain("Poland");
  });

  it("keeps the words of zohelo", () => {
    expect(FAMILY_INFO.standard.en).toBe("zohelo standard");
    expect(NEED_INFO.regions.en).toBe("Needs voivodeship data.");
  });

  it("draws every sample", () => {
    for (const s of Object.values({ ...CHART_SAMPLES, ...VARIANT_SAMPLES, ...EXTRA_VARIANT_SAMPLES }))
      for (const width of [320, 1100]) expect(buildScene(s, width).height, s.title).toBeGreaterThan(0);
  });
});
