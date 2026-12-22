import { describe, expect, it } from "vitest";
import { DEFAULT_WIDTH, buildScene } from "./ZChart";
import { COL, Draw, divergingColors, drawnSeries, intervalOf, valueAt, xKeys } from "./scene";
import { legendItems, toTable } from "./table";
import { CHART_SAMPLES } from "./samples";

describe("scene", () => {
  it("orders time keys by period and reads missing values as null", () => {
    const p = { ...CHART_SAMPLES.columns, categories: undefined };
    const series = [
      {
        id: "a",
        label: "a",
        points: [
          { x: "2025", y: 2 },
          { x: "2024", y: null },
        ],
      },
    ];
    expect(xKeys(p, series)).toEqual(["2024", "2025"]);
    expect(valueAt(series[0], "2024")).toBeNull();
    expect(valueAt(series[0], "2025")).toBe(2);
  });

  it("leaves interval bounds out of the drawn series", () => {
    const series = ["v", "lo", "hi"].map((id) => ({ id, label: id, points: [] }));
    const p = { ...CHART_SAMPLES.columns, series, opts: { interval: { lower: "lo", upper: "hi" } } };
    expect(intervalOf(p)!.lower.id).toBe("lo");
    expect(drawnSeries(p).map((s) => s.id)).toEqual(["v"]);
  });

  it("draws into one list and uses 4 or 5 diverging colours", () => {
    const d = new Draw();
    d.line(0, 0, 10, 10, COL.context);
    expect(d.els).toHaveLength(1);
    expect(divergingColors(4)).toHaveLength(4);
    expect(divergingColors(5)).toHaveLength(5);
  });
});

describe("chart, table and legend from one sample", () => {
  it("lays out at the default width and gives a table with rows of the header's length", () => {
    const sample = CHART_SAMPLES["grouped-bars"];
    expect(buildScene(sample, DEFAULT_WIDTH).stops.length).toBeGreaterThan(0);
    const table = toTable(sample);
    expect(table.rows.length).toBeGreaterThan(0);
    for (const row of table.rows) expect(row).toHaveLength(table.columns.length);
    expect(legendItems(sample).length).toBeGreaterThan(0);
  });
});
