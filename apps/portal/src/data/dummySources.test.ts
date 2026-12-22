import { describe, expect, it } from "vitest";
import { DIMENSIONS, DOMAINS, KPIS, LICENCES, SOURCES, UNITS } from "./dummyCatalog";
import { SAMPLE_TOPICS_DAY, heatOf, sampleTopics } from "./dummyTopics";

describe("sample catalogue", () => {
  it("has unique KPI keys and no empty list", () => {
    for (const list of [DIMENSIONS, DOMAINS, KPIS, LICENCES, SOURCES, UNITS]) expect(list.length).toBeGreaterThan(0);
    expect(new Set(KPIS.map((k) => k.kpi_key)).size).toBe(KPIS.length);
  });
});

describe("sample topics", () => {
  it("weights the three signals and rescales when one is missing", () => {
    expect(heatOf({ news: 1, volume: 1, attention: 1 })).toBe(1);
    expect(heatOf({ news: 2, volume: null, attention: null })).toBe(2);
    expect(heatOf({ news: null, volume: null, attention: null })).toBe(0);
  });

  it("ranks at most 10 topics per period, hottest first", () => {
    const { periods, generated_at } = sampleTopics();
    expect(generated_at.startsWith(SAMPLE_TOPICS_DAY)).toBe(true);
    for (const p of Object.values(periods)) {
      expect(p.topics.length).toBeGreaterThan(0);
      expect(p.topics.length).toBeLessThanOrEqual(10);
      expect(p.topics.map((t) => t.rank)).toEqual(p.topics.map((_, i) => i + 1));
      expect(p.topics.map((t) => t.heat)).toEqual(p.topics.map((t) => t.heat).sort((a, b) => b - a));
    }
  });
});
