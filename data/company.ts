export const company = {
  name: "Vizag Elevators",
  founded: 2008,
  yearsInBusiness: new Date().getFullYear() - 2008,
  address: {
    line1: "#43-18-1, Behind RK Bazaar",
    line2: "TSN Colony, Venkataraju Nagar",
    line3: "Akkayyapalem, Visakhapatnam - 530016",
    full: "#43-18-1, Behind RK Bazaar, TSN Colony, Venkataraju Nagar, Akkayyapalem, Visakhapatnam - 530016, Andhra Pradesh, India",
  },
  phones: ["+91 93483 25155", "+91 98855 23780"],
  phonesRaw: ["+919348325155", "+919885523780"],
  email: "vizagelevators@gmail.com",
  website: "www.vizagelevators.com",
};

// The "floors" that make up the primary site navigation, expressed as a real
// elevator panel would show them. Used by the FloorIndicator HUD and the main nav.
export const floors = [
  { code: "G", label: "Home", href: "/" },
  { code: "1", label: "About", href: "/about" },
  { code: "2", label: "Products", href: "/products" },
  { code: "3", label: "Services", href: "/services" },
  { code: "4", label: "Projects", href: "/projects" },
  { code: "5", label: "Gallery", href: "/gallery" },
  { code: "6", label: "Blog", href: "/blog" },
  { code: "7", label: "Contact", href: "/contact" },
];

export const stats = [
  { value: company.yearsInBusiness, suffix: "+", label: "Years in Business" },
  { value: 1200, suffix: "+", label: "Installations" },
  { value: 24, suffix: "/7", label: "Emergency Support" },
  { value: 98, suffix: "%", label: "AMC Renewal Rate" },
];
