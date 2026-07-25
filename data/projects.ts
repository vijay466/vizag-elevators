export type Project = {
  slug: string;
  title: string;
  location: string;
  category: "Residential" | "Commercial" | "Industrial" | "Institutional";
  year: string;
  summary: string;
  scope: string[];
};

export const projects: Project[] = [
  {
    slug: "seethammapeta-villa",
    title: "Private Villa Home Elevator",
    location: "Seethammapeta, Visakhapatnam",
    category: "Residential",
    year: "2024",
    summary:
      "A 3-stop MRL home elevator retrofitted into an existing stairwell void, finished in matte black steel with warm oak cabin panelling.",
    scope: ["Site survey & structural assessment", "MRL elevator supply & install", "Custom cabin interior", "Annual maintenance contract"],
  },
  {
    slug: "duvvada-apartments",
    title: "Duvvada Residency Apartments",
    location: "Duvvada, Visakhapatnam",
    category: "Residential",
    year: "2023",
    summary:
      "Twin passenger elevators for a G+8 residential block, engineered for high daily trip cycles across 96 units.",
    scope: ["Twin passenger elevator installation", "Group control coordination", "Fire recall integration", "5-year AMC"],
  },
  {
    slug: "mvp-corporate-tower",
    title: "MVP Colony Corporate Tower",
    location: "MVP Colony, Visakhapatnam",
    category: "Commercial",
    year: "2022",
    summary:
      "High-frequency commercial elevator bank with destination control for a nine-storey corporate office building.",
    scope: ["Commercial elevator bank (3 cars)", "Destination dispatch control", "Premium lobby-finish cabins"],
  },
  {
    slug: "steel-city-hospital",
    title: "Steel City Diagnostic Hospital",
    location: "Gajuwaka, Visakhapatnam",
    category: "Institutional",
    year: "2023",
    summary:
      "Stretcher-compatible hospital elevator with wide automatic doors and backup power auto-changeover for a diagnostic centre.",
    scope: ["Hospital elevator supply & install", "Backup power integration", "Staff training & handover"],
  },
  {
    slug: "rk-beach-showroom",
    title: "RK Beach Road Showroom",
    location: "RK Beach Road, Visakhapatnam",
    category: "Commercial",
    year: "2021",
    summary:
      "Panoramic glass capsule elevator as the visual centrepiece of a three-level automobile showroom atrium.",
    scope: ["Capsule elevator design & install", "Glass shaft structural coordination", "LED accent lighting integration"],
  },
  {
    slug: "gvmc-modernisation",
    title: "Legacy Building Modernisation",
    location: "Jagadamba Junction, Visakhapatnam",
    category: "Institutional",
    year: "2020",
    summary:
      "Full modernisation of a 15-year-old hydraulic elevator — new control system, cabin refit, and safety upgrade to current standards.",
    scope: ["Controller & drive modernisation", "Cabin interior refit", "Safety system upgrade", "Compliance certification"],
  },
];
