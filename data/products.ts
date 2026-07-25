export type Product = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  specs: { label: string; value: string }[];
  features: string[];
  idealFor: string[];
};

export const products: Product[] = [
  {
    slug: "home-elevators",
    name: "Home Elevators",
    category: "Residential",
    tagline: "Vertical mobility, built into the architecture of everyday life.",
    description:
      "Compact, quiet, and engineered to fit within existing stairwells or purpose-built shafts, our home elevators bring effortless movement between floors to independent houses and duplexes across Visakhapatnam — without demanding a full civil rebuild.",
    specs: [
      { label: "Capacity", value: "2–4 persons (180–400 kg)" },
      { label: "Speed", value: "0.15 – 0.4 m/s" },
      { label: "Shaft", value: "Minimal pit, no machine room" },
      { label: "Power", value: "Single-phase, 220V" },
    ],
    features: [
      "Whisper-quiet cabin operation",
      "Automatic rescue device on power failure",
      "Custom cabin interiors — wood, stone-finish, or glass",
      "Retrofit-friendly for existing homes",
    ],
    idealFor: ["Independent houses", "Duplex homes", "Senior-accessible residences"],
  },
  {
    slug: "passenger-elevators",
    name: "Passenger Elevators",
    category: "Commercial",
    tagline: "High-frequency movement for buildings that never slow down.",
    description:
      "Built for apartment blocks, office buildings, and institutions where reliability under continuous daily use matters most. Engineered for smooth acceleration, precise floor levelling, and long service intervals.",
    specs: [
      { label: "Capacity", value: "6–20 persons (408–1360 kg)" },
      { label: "Speed", value: "1.0 – 2.5 m/s" },
      { label: "Travel height", value: "Up to G+20" },
      { label: "Control", value: "Microprocessor-based, group control ready" },
    ],
    features: [
      "Precise floor levelling",
      "Energy-efficient VVVF drive",
      "Fire recall and emergency operation modes",
      "Designed for high daily trip cycles",
    ],
    idealFor: ["Apartment complexes", "Office buildings", "Institutions"],
  },
  {
    slug: "hospital-elevators",
    name: "Hospital Elevators",
    category: "Healthcare",
    tagline: "Engineered for stretchers, not just passengers.",
    description:
      "Wide-door, deep-cabin elevators sized for stretchers, wheelchairs, and hospital beds, with smooth, jerk-free rides that prioritise patient comfort and staff efficiency in critical-care settings.",
    specs: [
      { label: "Capacity", value: "1600–2500 kg" },
      { label: "Cabin size", value: "Stretcher & bed compatible" },
      { label: "Speed", value: "1.0 – 1.75 m/s" },
      { label: "Doors", value: "Wide automatic, anti-crush sensors" },
    ],
    features: [
      "Anti-bacterial cabin surfaces available",
      "Ultra-smooth start and stop for patient comfort",
      "Backup power auto-changeover",
      "Extra-wide doors for beds and stretchers",
    ],
    idealFor: ["Hospitals", "Nursing homes", "Diagnostic centres"],
  },
  {
    slug: "capsule-elevators",
    name: "Capsule Elevators",
    category: "Architectural",
    tagline: "The elevator as architecture, not equipment hidden away.",
    description:
      "Fully glazed panoramic capsule elevators designed to be a visual centrepiece — in atriums, malls, and statement residences — travelling in open view rather than concealed within a shaft.",
    specs: [
      { label: "Capacity", value: "4–13 persons" },
      { label: "Glazing", value: "Laminated safety glass, 180°–360° view" },
      { label: "Speed", value: "0.4 – 1.6 m/s" },
      { label: "Structure", value: "Self-supporting steel frame option" },
    ],
    features: [
      "Panoramic laminated glass cabin",
      "Illuminated handrails and floor lighting",
      "Custom frame finishes — brushed steel, brass, black chrome",
      "External or internal shaft mounting",
    ],
    idealFor: ["Malls & atriums", "Hotels", "Statement villas"],
  },
  {
    slug: "hydraulic-elevators",
    name: "Hydraulic Elevators",
    category: "Low-rise",
    tagline: "Power through fluid precision.",
    description:
      "Piston-driven hydraulic systems delivering strong load capacity and smooth travel for low-rise buildings, ideal where a machine room can be accommodated at the base of the shaft.",
    specs: [
      { label: "Capacity", value: "Up to 3000 kg" },
      { label: "Speed", value: "0.15 – 1.0 m/s" },
      { label: "Travel height", value: "Up to G+5 (low-rise optimal)" },
      { label: "Drive", value: "Piston-driven hydraulic power pack" },
    ],
    features: [
      "High load-bearing capacity",
      "Soft-start, jerk-free travel",
      "Reliable for goods and passenger use",
      "Lower shaft-top clearance required",
    ],
    idealFor: ["Low-rise commercial buildings", "Goods handling", "Warehouses"],
  },
  {
    slug: "mrl-elevators",
    name: "MRL Elevators",
    category: "Space-efficient",
    tagline: "No machine room. No compromise.",
    description:
      "Machine-Room-Less elevators that integrate the drive system within the shaft itself, saving rooftop space and simplifying building design — our most requested solution for modern residential and commercial builds.",
    specs: [
      { label: "Capacity", value: "180 – 1600 kg" },
      { label: "Speed", value: "Up to 2.0 m/s" },
      { label: "Machine room", value: "None required" },
      { label: "Drive", value: "Gearless traction motor" },
    ],
    features: [
      "Compact gearless traction motor within shaft",
      "Reduced building footprint and rooftop load",
      "Energy-efficient regenerative drive available",
      "Faster installation timeline",
    ],
    idealFor: ["Modern apartment buildings", "Space-constrained sites", "Retrofits"],
  },
  {
    slug: "commercial-elevators",
    name: "Commercial Elevators",
    category: "Commercial",
    tagline: "Built for footfall, finished for first impressions.",
    description:
      "Higher-capacity, higher-duty-cycle elevators for retail, hospitality, and corporate environments, balancing throughput with a finish quality that matches the front-of-house experience.",
    specs: [
      { label: "Capacity", value: "8–26 persons" },
      { label: "Speed", value: "1.0 – 3.0 m/s" },
      { label: "Duty cycle", value: "Heavy-duty, high-frequency rated" },
      { label: "Control", value: "Destination control option" },
    ],
    features: [
      "Heavy-duty component rating",
      "Premium cabin finish options",
      "Destination dispatch for high-traffic lobbies",
      "Scalable to multi-car banks",
    ],
    idealFor: ["Retail complexes", "Hotels", "Corporate towers"],
  },
  {
    slug: "glass-elevators",
    name: "Glass Elevators",
    category: "Architectural",
    tagline: "Transparency as a design statement.",
    description:
      "Partial or fully glazed cabins with a steel or glass shaft structure, letting light travel through a building rather than being blocked by it — a favourite for double-height residential foyers.",
    specs: [
      { label: "Glazing", value: "Tempered & laminated glass" },
      { label: "Frame", value: "Brushed steel or matte black" },
      { label: "Capacity", value: "3–10 persons" },
      { label: "Speed", value: "0.15 – 1.0 m/s" },
    ],
    features: [
      "Full or half-height glass cabin walls",
      "Glass shaft enclosure option",
      "Integrated LED accent lighting",
      "Matches double-height architectural foyers",
    ],
    idealFor: ["Luxury villas", "Duplex penthouses", "Showroom buildings"],
  },
  {
    slug: "customized-elevators",
    name: "Customized Elevators",
    category: "Bespoke",
    tagline: "When the brief doesn't fit a catalogue.",
    description:
      "For sites with unusual shaft dimensions, heritage structures, unconventional loads, or a specific design brief — our engineering team designs the elevator around your building, not the other way around.",
    specs: [
      { label: "Capacity", value: "Engineered to requirement" },
      { label: "Shaft", value: "Custom-fitted to existing structure" },
      { label: "Finish", value: "Fully bespoke materials & lighting" },
      { label: "Timeline", value: "Site survey → custom engineering plan" },
    ],
    features: [
      "Dedicated site survey and structural assessment",
      "Bespoke cabin materials and control panel design",
      "Solutions for heritage and irregular structures",
      "One-on-one engineering consultation",
    ],
    idealFor: ["Heritage buildings", "Irregular shaft dimensions", "Unique architectural briefs"],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
