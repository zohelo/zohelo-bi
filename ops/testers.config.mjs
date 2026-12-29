// Test users of bi.zohelo.com for the shared test browser of the lab (rutkala-lab/spec-engine-template, folder testers/; its
// README says how to run a round, from the root of this repository). They see a build with sample data, which needs no key and
// no sign-in: `cd apps/portal && VITE_DATA_MODE=dummy bunx vite build`. Who the portal is for: docs/product-principles.md.
// Goals only, never a hint where something is. The trial with five people (GUI-04) is not replaced by this.
const place = { language: "pl-PL", timezone: "Europe/Warsaw" };

export default {
  lab: "a4147d752ae2c8e8e4259f893ba8566bdcad033d",
  about: "This website has figures about Poland that you can look at, compare and take with you.",
  sample: "all its figures and dates are invented.",
  root: "apps/portal/dist",
  spa: true,
  api: "/api/",
  roles: [
    {
      id: "manager",
      who: "You are Beata, 47, head of sales in a company that makes furniture. You present to the board every month and are no friend of analytics tools.",
      knows: "Excel, PowerPoint",
      ...place,
      tasks: [
        "Find out how much people in Poland earn on average now.",
        "Compare two regions of your choice in wages or unemployment.",
        "Get a chart of what you found into your presentation, or the numbers into Excel.",
      ],
    },
    {
      id: "official",
      who: "You are Janusz, 55. You work in the office of a voivodeship and write reports about the labour market.",
      knows: "the Local Data Bank of Statistics Poland (BDL), Excel",
      ...place,
      tasks: [
        "Find the unemployment rate of your voivodeship, Podlaskie, over the last years.",
        "Find out from which source and which month the figure is, and what exactly it measures.",
        "Keep what you found, so that you can open it again next month.",
      ],
    },
    {
      id: "phone",
      who: "You are Ola, 31, an economics reporter. A colleague told you about a figure, and you want to check it on your phone in the tram.",
      device: "phone",
      ...place,
      tasks: [
        "Find the newest inflation figure and what it was a year ago.",
        "Send your colleague a link that shows exactly what you see.",
      ],
    },
  ],
};
