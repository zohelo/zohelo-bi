import { describe, expect, it } from "vitest";
import { CHART_FAMILY, FAMILY_INFO } from "./families";
import { GROUP_INFO, LIBRARY, VARIANTS, VARIANT_BY_ID } from "./library";
import { POLAND_BOX, VOIVODESHIP_CENTROIDS, VOIVODESHIP_PATHS } from "./polandMap";
import { VOIVODESHIP_TILES, geoKeyOf, tileMapSeries, tileValues } from "./tiles";
import { CHART_SAMPLES } from "./samples";

const keys = VOIVODESHIP_TILES.map((t) => t.key).sort();

describe("chart library tables", () => {
  it("every chart type has a family with a name, and every variant draws a known type", () => {
    expect(Object.keys(CHART_FAMILY).sort()).toEqual(Object.keys(CHART_SAMPLES).sort());
    for (const family of Object.values(CHART_FAMILY)) expect(FAMILY_INFO[family].pl && FAMILY_INFO[family].en).toBeTruthy();
    for (const v of VARIANTS) expect(CHART_FAMILY[v.chart]).toBeTruthy();
  });

  it("variant ids are unique and belong to their type", () => {
    expect(Object.keys(VARIANT_BY_ID)).toHaveLength(VARIANTS.length);
    for (const t of LIBRARY) {
      expect(GROUP_INFO[t.group]).toBeTruthy();
      for (const v of t.variants) expect(v.id.startsWith(`${t.id}.`)).toBe(true);
    }
  });
});

describe("voivodeship geometry", () => {
  it("has 16 tiles on separate cells, with an outline and a centre inside the map box for each", () => {
    expect(keys).toHaveLength(16);
    expect(new Set(VOIVODESHIP_TILES.map((t) => `${t.col},${t.row}`)).size).toBe(16);
    expect(Object.keys(VOIVODESHIP_PATHS).sort()).toEqual(keys);
    expect(Object.keys(VOIVODESHIP_CENTROIDS).sort()).toEqual(keys);
    for (const [x, y] of Object.values(VOIVODESHIP_CENTROIDS)) {
      expect(x > 0 && x < POLAND_BOX.width && y > 0 && y < POLAND_BOX.height).toBe(true);
    }
  });

  it("reads values by the geography part of a key and fills gaps with null", () => {
    expect(geoKeyOf("PL-14|gus|total")).toBe("PL-14");
    const series = tileMapSeries({ "PL-14": 3.6 }, "rate");
    expect(series.points).toHaveLength(16);
    expect(tileValues(series).get("PL-14")).toBe(3.6);
    expect(tileValues(series).get("PL-02")).toBeNull();
  });
});
