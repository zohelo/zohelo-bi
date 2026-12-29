import { describe, expect, it } from "vitest";
import * as stats from "./index";

// The methods are tested in the lab. Here: the analyses find what they use, at the version this repository names.
describe("the statistics of the lab", () => {
  it("gives every method the analyses use", () => {
    const used = [
      "betaConvergence",
      "change",
      "correlation",
      "crossCorrelation",
      "decompose",
      "dispersion",
      "forecast",
      "mean",
      "sd",
      "trend",
    ];
    expect(used.filter((name) => typeof stats[name as keyof typeof stats] !== "function")).toEqual([]);
  });
  it("answers a small case of each question as before", () => {
    expect(stats.trend([5, 4.8, 4.6, 4.4, 4.2, 4.0], 4, false)!.perYear).toBeCloseTo(-0.8, 6);
    const season = [10, -5, -5, 0];
    const y = Array.from({ length: 20 }, (_, i) => 100 + 2 * i + season[i % 4]!);
    expect(stats.decompose(y, 4)!.seasonal.map((v) => Math.round(v * 100) / 100)).toEqual(season);
    const repeats = Array.from({ length: 36 }, (_, i) => [5, 9, 2, 7, 4, 8, 1, 6, 3, 9, 2, 5][i % 12]!);
    expect(stats.forecast(repeats, 12, 12)!.forecast).toMatchObject({ method: "naive", mean: repeats.slice(24) });
    expect(stats.correlation([1, 2, null, 4, 5, 6], [2, 4, 9, 8, 10, 12])!).toMatchObject({ n: 5 });
  });
});
