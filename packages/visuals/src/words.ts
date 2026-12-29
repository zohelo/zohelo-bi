// The texts of the guide that are zohelo's own. A file of its own, so that a page with a chart does not load the
// catalogue of all types with it.

import { FAMILY_INFO as FAMILIES, NEED_INFO as NEEDS, STYLE_INFO as STYLES } from "@rutkala-lab/parts/charts";

export const FAMILY_INFO: typeof FAMILIES = {
  ...FAMILIES,
  standard: { ...FAMILIES.standard, pl: "Standard zohelo", en: "zohelo standard" },
};
export const STYLE_INFO: typeof STYLES = {
  ...STYLES,
  standard: {
    ...STYLES.standard,
    notePl: "Domyślny język zohelo: jeden wniosek na wykres, wytyczne ONS, Eurostatu i Our World in Data.",
    noteEn: "The zohelo default: one message per chart, ONS, Eurostat and Our World in Data guidance.",
  },
};
export const NEED_INFO: typeof NEEDS = {
  ...NEEDS,
  regions: { pl: "Wymaga danych dla województw.", en: "Needs voivodeship data." },
};
