export type Testimonial = {
  name: string;
  location: string;
  project: string;
  quote: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: "K. Ramesh",
    location: "Seethammapeta",
    project: "Home Elevator",
    quote:
      "The team surveyed our stairwell twice before quoting, so there were no surprises during installation. Three years on, it hasn't missed a beat.",
    rating: 5,
  },
  {
    name: "Dr. Anitha Rao",
    location: "Gajuwaka",
    project: "Hospital Elevator",
    quote:
      "We needed an elevator wide enough for stretchers without slowing down daily traffic. Vizag Elevators got the sizing right the first time.",
    rating: 5,
  },
  {
    name: "P. Suresh Kumar",
    location: "Duvvada",
    project: "Passenger Elevators, Residential Block",
    quote:
      "Twin elevators for 96 units meant they had to get the traffic planning right. Residents haven't had a single complaint about wait times.",
    rating: 5,
  },
  {
    name: "M. Lakshmi",
    location: "MVP Colony",
    project: "Commercial Elevator Bank",
    quote:
      "What impressed me most was the AMC team — they show up before we even notice something's off. That's rare.",
    rating: 5,
  },
];
