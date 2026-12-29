import { describe, expect, it } from "vitest";
import { dummy } from "../../data/dummy";
import type { Kpi } from "../../data";
import { RECIPES, analyseConvergence, analyseForecast, analyseRelation, analyseSeason, analyseTrend, inputOf, nextPeriod } from "./recipes";

const cat = await dummy.catalog();
const kpi = (k: string) => cat.kpis.find((x) => x.kpi_key === k) as Kpi;
const total = async (k: string, geo = "PL") => {
  const s = await dummy.series(k, { geographies: [geo] });
  return { kpi: kpi(k), geo, points: (s.find((x) => Object.keys(x.members).length === 0) ?? s[0])!.points };
};
const ctx = { cat, lang: "pl" as const };

describe("analysis recipes", () => {
  it("every recipe has an example that the catalogue can show", () => {
    for (const r of RECIPES) expect(r.example.filter((k) => kpi(k)).length, r.id).toBeGreaterThanOrEqual(r.needs === "pair" ? 2 : 1);
  });
  it("steps periods forward", () => {
    expect(nextPeriod("2026-12")).toBe("2027-01");
    expect(nextPeriod("2026-Q4")).toBe("2027-Q1");
    expect(nextPeriod("2025")).toBe("2026");
  });
  it("reads 'previous year = 100' as a change in per cent", () => {
    const i = inputOf(kpi("cpi_annual_rate"), "PL", { unit_key: "index_py_100", points: [{ period: "2025-12", value: 102.4 }] });
    expect([i.kpi.unit_key, i.points[0]!.value]).toEqual(["pct", 2.4]);
  });
  it("trend: a growth rate for a level, points for a rate", async () => {
    const wage = analyseTrend(await total("avg_wage"), ctx);
    if (!wage.ok) throw new Error(wage.problem);
    expect(wage.finding).toMatch(/rośnie średnio o [\d,]+% rocznie/);
    expect(wage.cards[0]!.chart.series.map((s) => s.id)).toEqual(["y", "trend"]);
    const rate = analyseTrend(await total("registered_unemployment"), ctx);
    if (!rate.ok) throw new Error(rate.problem);
    expect(rate.facts[0]!.value).toMatch(/pp$/);
  });
  it("seasonality: refuses annual data, names the high and the low period", async () => {
    const annual = analyseSeason(await total("gdp_per_capita_region"), ctx);
    expect(annual.ok).toBe(false);
    const s = analyseSeason(await total("overnight_stays"), ctx);
    if (!s.ok) throw new Error(s.problem);
    expect(s.cards).toHaveLength(2);
    expect(s.cards[0]!.chart.categories).toHaveLength(12);
    // Calendar order: the first bar is January.
    expect(s.cards[0]!.chart.categories![0]!.label).toBe("sty");
    expect(s.finding).toMatch(/silna sezonowość, najwyżej/);
  });
  it("forecast: a year ahead with an interval that contains the point forecast", async () => {
    const f = analyseForecast(await total("avg_wage"), ctx);
    if (!f.ok) throw new Error(f.problem);
    const z = f.cards[0]!.chart;
    const y = z.series.find((s) => s.id === "y")!.points;
    const lo = z.series.find((s) => s.id === "lo")!.points.at(-1)!.y!;
    const hi = z.series.find((s) => s.id === "hi")!.points.at(-1)!.y!;
    expect(lo).toBeLessThan(y.at(-1)!.y!);
    expect(hi).toBeGreaterThan(y.at(-1)!.y!);
    expect(z.opts?.forecastFrom).toBe(nextPeriod(kpi("avg_wage").last_period));
    expect(f.facts.some((x) => /Metoda/.test(x.label))).toBe(true);
    expect(f.cautions.at(-1)).toMatch(/przedłuża dotychczasowy wzorzec/);
  });
  it("trend: a series that merely wanders gets its first and last value, a still one no direction", async () => {
    const input = await total("registered_unemployment");
    // Steps up and down without a rule, from a fixed generator.
    let seed = 7;
    let level = 20;
    const walk = input.points.slice(0, 96).map((p) => {
      seed = (seed * 16807) % 2147483647;
      level += seed % 2 ? 0.3 : -0.3;
      return { ...p, value: level };
    });
    const w = analyseTrend({ ...input, points: walk }, ctx);
    if (!w.ok) throw new Error(w.problem);
    expect(w.finding).toMatch(/: od .+ do .+; trwałego kierunku nie da się stwierdzić$/);
    expect(w.facts.map((f) => f.label)).not.toContain("Średnia zmiana rocznie");
    const s = analyseTrend({ ...input, points: walk.map((p) => ({ ...p, value: 5 })) }, ctx);
    if (!s.ok) throw new Error(s.problem);
    expect(s.finding).toMatch(/bez zmian/);
    expect(s.finding).not.toMatch(/0,0/);
  });
  it("forecast: a straight line goes on as it is, and an empty period cuts the data before it", async () => {
    const wage = await total("avg_wage");
    const line = wage.points.slice(-36).map((p, i) => ({ ...p, value: 1000 + 10 * i }));
    const f = analyseForecast({ ...wage, points: line }, ctx);
    if (!f.ok) throw new Error(f.problem);
    expect(f.cards[0]!.chart.series[0]!.points.at(-1)!.y).toBeCloseTo(1000 + 10 * 47, 6);
    const holed = analyseForecast({ ...wage, points: line.map((p, i) => (i === 5 ? { ...p, value: null } : p)) }, ctx);
    if (!holed.ok) throw new Error(holed.problem);
    expect(holed.cautions[0]).toMatch(/^Liczymy od okresu/);
  });
  it("forecast: forecast and range stay within what the indicator can be", async () => {
    const wage = await total("avg_wage");
    const rate = (from: number, kpi = "extreme_poverty", unit = "pct_population") =>
      analyseForecast(
        {
          ...wage,
          kpi: { ...wage.kpi, kpi_key: kpi, unit_key: unit },
          points: wage.points.slice(-36).map((p, i) => ({ ...p, value: from + Math.sin(i * 2.4) })),
        },
        ctx,
      );
    const bounds = (r: ReturnType<typeof rate>) => {
      if (!r.ok) throw new Error(r.problem);
      const ys = (id: string) => r.cards[0]!.chart.series.find((s) => s.id === id)!.points.map((p) => p.y!);
      return { lo: Math.min(...ys("lo")), hi: Math.max(...ys("hi")) };
    };
    expect(bounds(rate(1.2)).lo).toBe(0);
    expect(bounds(rate(98.8)).hi).toBe(100);
    // A change can be below zero, so it has no limits.
    expect(bounds(rate(1.2, "real_wage_growth", "pct")).lo).toBeLessThan(0);
  });
  it("relationship: two walks that have nothing to do with each other get no link and no leader", async () => {
    const [a, b] = [await total("cpi_annual_rate"), await total("nbp_reference_rate")];
    let seed = 11;
    const walk = (points: typeof a.points) => {
      let level = 50;
      return points.map((p) => {
        seed = (seed * 16807) % 2147483647;
        level += (seed % 1000) / 1000 - 0.5;
        return { ...p, value: level };
      });
    };
    const r = analyseRelation({ ...a, points: walk(a.points) }, { ...b, points: walk(b.points) }, ctx);
    if (!r.ok) throw new Error(r.problem);
    expect(r.finding).toMatch(/nie da się stwierdzić związku/);
    expect(r.facts.find((f) => f.label === "Co wyprzedza")!.value).toBe("nie da się stwierdzić");
  });
  it("relationship: two amounts that both rise steadily get no link, two that really move together do", async () => {
    const wage = await total("avg_wage");
    const other = { ...wage, kpi: { ...wage.kpi, kpi_key: "median_wage" } };
    let seed = 7;
    const chance = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5;
    const points = (f: (i: number) => number) => wage.points.map((p, i) => ({ ...p, value: f(i) }));
    const line = () => points((i) => 100 + i + chance());
    const steady = () => points((i) => 100 * 1.006 ** i * (1 + chance() / 100));
    const pair = (x: typeof wage.points, y: typeof wage.points) => {
      const r = analyseRelation({ ...wage, points: x }, { ...other, points: y }, ctx);
      if (!r.ok) throw new Error(r.problem);
      return r;
    };
    expect(pair(line(), line()).finding).toMatch(/nie da się stwierdzić związku/);
    expect(pair(steady(), steady()).finding).toMatch(/nie da się stwierdzić związku/);
    const swing = wage.points.map(() => 8 * chance());
    expect(
      pair(
        points((i) => 100 + i + swing[i]!),
        points((i) => 300 + i + 3 * swing[i]!),
      ).finding,
    ).toMatch(/związek silny/);
  });
  it("relationship: a short yearly series says that no link told is not no link", async () => {
    const gdp = await total("gdp_per_capita_region");
    let seed = 5;
    const chance = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5;
    const points = () => gdp.points.slice(-15).map((p) => ({ ...p, value: 100 + 10 * chance() }));
    const other = { ...gdp, kpi: { ...gdp.kpi, kpi_key: "other" } };
    const r = analyseRelation({ ...gdp, points: points() }, { ...other, points: points() }, ctx);
    if (!r.ok) throw new Error(r.problem);
    expect(r.finding).toMatch(/nie da się stwierdzić związku/);
    expect(r.cautions.some((c) => /krótki szereg roczny/.test(c))).toBe(true);
  });
  it("relationship: compares yearly changes and refuses mixed frequencies", async () => {
    const r = analyseRelation(await total("cpi_annual_rate"), await total("nbp_reference_rate"), ctx);
    if (!r.ok) throw new Error(r.problem);
    expect(r.finding).toMatch(/korelacja -?[\d,]+/);
    expect(r.cards[0]!.chart.type).toBe("scatter");
    expect(r.cautions.some((c) => /nie oznacza przyczyny/.test(c))).toBe(true);
    const mixed = analyseRelation(await total("avg_wage"), await total("gdp_per_capita_region"), ctx);
    expect(mixed.ok).toBe(false);
    const same = analyseRelation(await total("avg_wage"), await total("avg_wage"), ctx);
    expect(same.ok).toBe(false);
  });
  it("convergence: spread over time and catching-up across voivodeships", async () => {
    const voiv = cat.geographies.filter((g) => g.level === "voivodeship").map((g) => g.key);
    const series = await dummy.series("gdp_per_capita_region", { geographies: voiv });
    const c = analyseConvergence(
      {
        kpi: kpi("gdp_per_capita_region"),
        units: voiv.map((g) => ({ geo: g, points: series.find((s) => s.geography === g)?.points ?? [] })),
        scopePl: "województwami",
        scopeEn: "voivodeships",
      },
      ctx,
    );
    if (!c.ok) throw new Error(c.problem);
    expect(c.finding).toMatch(/różnice między województwami/);
    expect(c.cards.length).toBeGreaterThanOrEqual(1);
    expect(c.facts[0]!.label).toMatch(/Rozrzut w \d{4}/);
  });
});
