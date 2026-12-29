// The map of Poland for pages that need only its outlines (the picture behind the home page). A file of its own, so
// that such a page does not load the charts with it.

import { POLAND } from "@rutkala-lab/parts/charts/maps/poland";

export const VOIVODESHIP_TILES = POLAND.regions;
export const POLAND_BOX = POLAND.box;
/** In the order of the keys: where outlines touch, the picture behind the home page paints the later one on top. */
export const VOIVODESHIP_PATHS: Record<string, string> = Object.fromEntries(
  POLAND.regions.map((r): [string, string] => [r.key, r.path]).sort(([a], [b]) => a.localeCompare(b)),
);
