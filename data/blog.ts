export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  body: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "home-elevator-buying-guide",
    title: "A Home Elevator Buying Guide for Vizag Homeowners",
    excerpt:
      "Shaft space, power supply, load capacity, and budget — the four decisions that actually determine which home elevator fits your house.",
    date: "2026-06-02",
    readTime: "6 min read",
    category: "Buying Guide",
    body: [
      "Most homeowners start the home elevator conversation with a model name in mind. It's usually the wrong starting point. The right starting point is your shaft: how much horizontal and vertical space you actually have, and whether it's an existing stairwell void or a space you're building from scratch.",
      "Once shaft dimensions are confirmed, power supply is the next constraint. Most home elevators in Visakhapatnam run comfortably on a single-phase 220V connection, which means no separate transformer or heavy electrical work in most independent houses.",
      "Load capacity should be sized to your household, not to a generic default. A two-person cabin suits most nuclear families; larger joint families or homes expecting a wheelchair user should size up from the start, since retrofitting capacity later means redoing the shaft.",
      "Finally, budget conversations go smoother when they're scoped early against your actual shaft and capacity requirements — not against a brochure price for a different configuration. A site visit before a quotation is the difference between an accurate number and a surprise later.",
    ],
  },
  {
    slug: "amc-why-it-matters",
    title: "Why an Annual Maintenance Contract Matters More Than the Installation",
    excerpt:
      "An elevator's first day of use is the easy part. Here's what actually determines whether it's still running smoothly in year seven.",
    date: "2026-05-18",
    readTime: "4 min read",
    category: "Maintenance",
    body: [
      "Elevator failures rarely happen on installation day. They happen gradually — a control board that drifts out of calibration, a door sensor that accumulates dust, a cable that stretches by fractions of a millimetre over years of use.",
      "An Annual Maintenance Contract exists to catch these before they become a stuck cabin or an emergency call. Scheduled preventive visits check exactly the components that degrade silently: brake linings, door mechanisms, backup power systems, and control calibration.",
      "The AMC conversation is also where most buildings discover whether their installer still exists in year five. Choosing a company with a genuine local service team — not just a sales office — is the single biggest predictor of long-term reliability.",
    ],
  },
  {
    slug: "mrl-vs-hydraulic",
    title: "MRL vs Hydraulic Elevators: Which Fits Your Building?",
    excerpt:
      "Machine-room-less and hydraulic systems solve different problems. Here's how to tell which one your site actually needs.",
    date: "2026-04-27",
    readTime: "5 min read",
    category: "Technology",
    body: [
      "Hydraulic elevators use a fluid-driven piston to lift the cabin, which gives them strong load capacity and a smooth ride — but they need a machine room, typically at the base of the shaft, and are best suited to low-rise buildings up to around five floors.",
      "MRL (Machine-Room-Less) elevators integrate the drive motor within the shaft itself using a compact gearless traction system. No separate machine room means a smaller building footprint and no rooftop load — which is why it's become the default choice for modern apartment buildings and space-constrained sites.",
      "The deciding factor is usually the site, not personal preference: if you have machine room space and need heavy load capacity on a low-rise structure, hydraulic remains a dependable choice. If you're optimising for space or building above five floors, MRL is almost always the better fit.",
    ],
  },
];
