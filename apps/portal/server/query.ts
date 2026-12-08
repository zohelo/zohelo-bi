// SQL building for the query API, kept out of functions/ (every file there becomes a route).
// Pure: takes the request path, returns SQL strings; the R2 SQL call and the published-file readers are passed in.
// The only SQL query is the measure catalogue; everything else is a published file, validated.

import {
  validateCalendarV2,
  validateCatalog,
  validateCatalogV2,
  validateKpiLatest,
  validateLatestV2,
  validateSeriesV2,
  validateTopics,
} from "@zohelo/semantic";
import type { ReadPublished } from "./published";

export const MAX_ROWS = 20000;

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export type Rows = Record<string, unknown>[];
export type RunSql = (query: string) => Promise<Rows>;

export function catalogSql(namespace: string): string {
  return `SELECT measure_key, source_system, block_id, block_name, measure_name, unit_key,
              CAST(first_date AS VARCHAR) AS first_date, CAST(last_date AS VARCHAR) AS last_date,
              series, points, areas, activated, status
       FROM ${namespace}.dim_measure
       ORDER BY activated DESC, source_system, measure_name
       LIMIT ${MAX_ROWS}`;
}

/** Reads `rel` from the published layer and validates it; 404 when the layer is not configured or the file is missing. */
async function readJson<T>(read: ReadPublished | undefined, rel: string, validate: (x: unknown) => T): Promise<T> {
  if (!read) throw new HttpError(404, "published layer not configured");
  const text = await read(rel);
  if (text === null) throw new HttpError(404, `not published: ${rel}`);
  return validate(JSON.parse(text));
}

/**
 * Answers one API path; `run` executes a query against R2 SQL (the measure catalogue only); `read` reads the v1
 * prefix (catalog.json, kpi/<kpi_key>/latest.json, the internal review copy of topics.json); `readV2` reads the v2 prefix (contract v2: catalog.json, latest.json, kpi/<kpi_key>/series.json, calendar.json,
 * topics.json).
 */
export async function route(path: string[], run: RunSql, read?: ReadPublished, readV2?: ReadPublished): Promise<unknown> {
  if (path.length === 1 && path[0] === "catalog") return run(catalogSql("gold"));

  if (path.length === 2 && path[0] === "published" && path[1] === "catalog") {
    return readJson(read, "catalog/catalog.json", validateCatalog);
  }

  if (path.length === 4 && path[0] === "published" && path[1] === "kpi" && path[3] === "latest") {
    const key = path[2] ?? "";
    if (!/^[a-z0-9_]+$/.test(key)) throw new HttpError(404, `unknown kpi: ${key}`);
    return readJson(read, `kpi/${key}/latest.json`, validateKpiLatest);
  }

  if (path.length === 2 && path[0] === "published" && path[1] === "topics") {
    return readJson(readV2, "topics.json", validateTopics);
  }

  // The internal review copy of topics.json (zohelo-data docs/topics.md, "Internal review"): written while topics are
  // not switched on for the portals; same path as the data portal serves it.
  if (path.join("/") === "published/v1/review/topics.json") {
    return readJson(read, "review/topics.json", validateTopics);
  }

  // Contract v2 (zohelo-data docs/published.md): what the live provider reads.
  if (path.length >= 3 && path[0] === "published" && path[1] === "v2") {
    const rest = path.slice(2);
    if (rest.length === 1 && rest[0] === "catalog") return readJson(readV2, "catalog.json", validateCatalogV2);
    if (rest.length === 1 && rest[0] === "latest") return readJson(readV2, "latest.json", validateLatestV2);
    if (rest.length === 1 && rest[0] === "calendar") return readJson(readV2, "calendar.json", validateCalendarV2);
    if (rest.length === 3 && rest[0] === "kpi" && rest[2] === "series") {
      const key = rest[1] ?? "";
      if (!/^[a-z0-9_]+$/.test(key)) throw new HttpError(404, `unknown kpi: ${key}`);
      return readJson(readV2, `kpi/${key}/series.json`, validateSeriesV2);
    }
  }
  throw new HttpError(404, "not found");
}
