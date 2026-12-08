import { describe, expect, it } from "vitest";
import { catalogSql, route } from "./query";

const noSql = async () => {
  throw new Error("no SQL expected");
};

describe("SQL", () => {
  it("reads the measure catalogue of the namespace", () => {
    expect(catalogSql("gold")).toContain("FROM gold.dim_measure");
    expect(catalogSql("gold")).toContain("LIMIT 20000");
  });
});

describe("route", () => {
  it("runs the catalogue query for /catalog", async () => {
    let query = "";
    const run = async (q: string) => {
      query = q;
      return [];
    };
    await expect(route(["catalog"], run)).resolves.toEqual([]);
    expect(query).toContain("FROM gold.dim_measure");
  });

  // The live metric routes went with the Gold metrics tables (zohelo-data #3609, O55).
  for (const path of [
    ["manifest"],
    ["metrics", "population", "series"],
    ["metrics", "population", "members"],
    ["metrics"],
    ["..", "manifest"],
    [],
  ]) {
    it(`answers 404 for /${path.join("/")} without SQL`, async () => {
      await expect(route(path, noSql)).rejects.toMatchObject({ status: 404 });
    });
  }
});
