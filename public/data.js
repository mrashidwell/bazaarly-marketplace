window.BAZAARLY_CATEGORIES = [
  {
    id: "all",
    label: "All Categories",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`
  },
  {
    id: "cars",
    label: "Cars",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 17h14v-5l-2-5H7l-2 5v5Z"/><circle cx="7.5" cy="17" r="1.8"/><circle cx="16.5" cy="17" r="1.8"/></svg>`
  },
  {
    id: "bikes",
    label: "Bikes",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M8.5 16.5H13l2.5-6h2M13 16.5l-2-6H8.5"/></svg>`
  },
  {
    id: "mobiles",
    label: "Mobiles",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="2.5" width="12" height="19" rx="2.2"/><path d="M11 18.5h2"/></svg>`
  },
  {
    id: "electronics",
    label: "Electronics",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/></svg>`
  },
  {
    id: "furniture",
    label: "Furniture",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3"/><path d="M2 14a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3H2v-3Z"/><path d="M5 17v2M19 17v2"/></svg>`
  },
  {
    id: "properties",
    label: "Properties",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 10.5 9-7 9 7"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/></svg>`
  },
  {
    id: "jobs",
    label: "Jobs",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></svg>`
  },
  {
    id: "services",
    label: "Services",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-2.4 2-3.2Z"/></svg>`
  }
];

window.BAZAARLY_CITIES = [
  "Bengaluru",
  "Mumbai",
  "Delhi NCR",
  "Hyderabad",
  "Pune",
  "Chennai",
  "Kolkata",
  "Jaipur"
];

const HOURS_AGO = (hours) => Date.now() - hours * 3600 * 1000;

window.BAZAARLY_SEED_LISTINGS = [
  {
    id: "ad-suv-101",
    title: "2021 Compact SUV ZXi Petrol — Single Owner, Showroom Serviced",
    category: "cars",
    price: 845000,
    priceUnit: "",
    negotiable: true,
    condition: "Like New",
    city: "Bengaluru",
    area: "Indiranagar",
    highlights: "2021 • 34,200 km • Petrol • Manual • KA-03",
    description:
      "Well-kept pearl white compact SUV driven mostly on city commutes. Zero accident history, complete authorized service record available, comprehensive insurance valid till August. Includes rear camera, Apple CarPlay/Android Auto, and fresh set of front tyres. Serious buyers welcome for a test drive.",
    images: ["./images/suv-car.jpg"],
    sellerName: "Karthik Nair",
    sellerSince: "2020",
    sellerVerified: true,
    phone: "+91 98450 71422",
    featured: true,
    sold: false,
    isMine: false,
    createdAt: HOURS_AGO(5),
    specs: {
      "Year": "2021",
      "Kilometers": "34,200 km",
      "Fuel / Gear": "Petrol • Manual",
      "Owners": "1st Owner"
    }
  },
  {
    id: "ad-bike-102",
    title: "Classic 350cc Matte Black Cruiser — Low KM, Excellent Condition",
    category: "bikes",
    price: 162000,
    priceUnit: "",
    negotiable: true,
    condition: "Like New",
    city: "Pune",
    area: "Kothrud",
    highlights: "2023 • 7,800 km • Dual ABS • MH-12",
    description:
      "Barely ridden matte black 350cc cruiser motorcycle. Always parked under cover, serviced twice at authorized workshop. Comes with both original keys, helmet lock, engine guard, and valid insurance. Relocating out of town, hence selling.",
    images: ["./images/motorcycle.jpg"],
    sellerName: "Rohan Deshmukh",
    sellerSince: "2022",
    sellerVerified: true,
    phone: "+91 97654 33819",
    featured: true,
    sold: false,
    isMine: false,
    createdAt: HOURS_AGO(11),
    specs: {
      "Model Year": "2023",
      "Driven": "7,800 km",
      "Engine": "349 cc • Dual ABS",
      "Registration": "MH-12 (Pune)"
    }
  },
  {
    id: "ad-mobile-103",
    title: "Flagship Titanium Smartphone 256 GB with Box & Original Bill",
    category: "mobiles",
    price: 68500,
    priceUnit: "",
    negotiable: false,
    condition: "Like New",
    city: "Mumbai",
    area: "Andheri West",
    highlights: "256 GB • Battery 92% • Scratchless • Indian Unit",
    description:
      "Natural titanium flagship smartphone in spotless condition with tempered glass and MagSafe case applied from day one. Original box, braided cable, and GST invoice included. Battery health stands at 92%. Happy to meet at a café or metro station in Andheri/Bandra.",
    images: ["./images/smartphone.jpg"],
    sellerName: "Priya Kulkarni",
    sellerSince: "2019",
    sellerVerified: true,
    phone: "+91 98201 66408",
    featured: true,
    sold: false,
    isMine: false,
    createdAt: HOURS_AGO(18),
    specs: {
      "Storage": "256 GB",
      "Battery Health": "92%",
      "Warranty": "3 months left",
      "Box & Bill": "Both available"
    }
  },
  {
    id: "ad-laptop-104",
    title: "Slim Silver Ultrabook 14\" — 16 GB RAM, 512 GB SSD, All-Day Battery",
    category: "electronics",
    price: 54000,
    priceUnit: "",
    negotiable: true,
    condition: "Good",
    city: "Hyderabad",
    area: "Gachibowli",
    highlights: "16 GB RAM • 512 GB NVMe • 14\" Display • Charger Included",
    description:
      "Lightweight aluminum ultrabook ideal for coding, remote work, and college projects. Clean keyboard and crisp display with no dead pixels. Battery lasts 8+ hours on typical browsing and docs. Upgrading to a desktop workstation, open to reasonable offers.",
    images: ["./images/laptop.jpg"],
    sellerName: "Vikram Reddy",
    sellerSince: "2021",
    sellerVerified: true,
    phone: "+91 90004 28157",
    featured: false,
    sold: false,
    isMine: false,
    createdAt: HOURS_AGO(29),
    specs: {
      "Memory": "16 GB RAM",
      "Storage": "512 GB SSD",
      "Screen": "14-inch IPS",
      "Accessories": "Original 65W charger"
    }
  },
  {
    id: "ad-sofa-105",
    title: "Modern Charcoal Grey L-Shaped 5-Seater Sofa with Cushions",
    category: "furniture",
    price: 24500,
    priceUnit: "",
    negotiable: true,
    condition: "Good",
    city: "Delhi NCR",
    area: "Sector 50, Noida",
    highlights: "5-Seater • Stain-Resistant Fabric • Pet-Free Home",
    description:
      "Comfortable modular L-shaped fabric sofa purchased 18 months ago. Solid wood frame, firm high-density cushions, and no tears or sagging. Includes all matching neutral throw cushions. Buyer to arrange tempo pickup; ground-floor lift access available.",
    images: ["./images/sofa.jpg"],
    sellerName: "Neha Malhotra",
    sellerSince: "2021",
    sellerVerified: false,
    phone: "+91 98112 50944",
    featured: false,
    sold: false,
    isMine: false,
    createdAt: HOURS_AGO(42),
    specs: {
      "Seating": "5-Seater L-Shape",
      "Material": "Woven Fabric",
      "Age": "1.5 years old",
      "Pickup": "Lift access available"
    }
  },
  {
    id: "ad-prop-106",
    title: "Bright 2BHK Semi-Furnished Apartment with Green Balcony",
    category: "properties",
    price: 34000,
    priceUnit: "/mo",
    negotiable: true,
    condition: "Like New",
    city: "Chennai",
    area: "Adyar",
    highlights: "1,120 sq.ft • 2 Baths • Covered Parking • Family/Working",
    description:
      "Airy east-facing 2BHK apartment on the 4th floor with sliding balcony doors overlooking trees. Includes modular kitchen, wardrobes in both bedrooms, geysers, ceiling fans, and 1 covered car parking spot. 24/7 security and power backup. Zero brokerage — posted directly by owner.",
    images: ["./images/apartment.jpg"],
    sellerName: "Sundar Krishnan",
    sellerSince: "2018",
    sellerVerified: true,
    phone: "+91 98401 77230",
    featured: true,
    sold: false,
    isMine: false,
    createdAt: HOURS_AGO(54),
    specs: {
      "Area": "1,120 sq.ft",
      "Furnishing": "Semi-Furnished",
      "Deposit": "4 Months Rent",
      "Listed By": "Direct Owner"
    }
  },
  {
    id: "ad-job-107",
    title: "Junior Frontend Developer (HTML/CSS/JS) — Local E-Commerce Team",
    category: "jobs",
    price: 38000,
    priceUnit: "/mo",
    negotiable: false,
    condition: "New",
    city: "Jaipur",
    area: "Malviya Nagar",
    highlights: "Full-Time • Hybrid • 0–2 Yrs Experience • Immediate Join",
    description:
      "Small growing retail tech studio hiring a junior frontend developer to maintain storefront pages and improve mobile speed. Comfortable working with HTML, CSS, vanilla JS or React. 5-day week with flexible morning hours and mentorship from senior engineers.",
    images: [],
    editorialKicker: "Hiring • Full-Time",
    editorialHeadline: "Junior Frontend Developer",
    sellerName: "Ananya Jain (HR)",
    sellerSince: "2023",
    sellerVerified: true,
    phone: "+91 98290 44112",
    featured: false,
    sold: false,
    isMine: false,
    createdAt: HOURS_AGO(68),
    specs: {
      "Role Type": "Full-Time • Hybrid",
      "Experience": "0 – 2 Years",
      "Schedule": "Mon – Fri",
      "Pay": "₹38,000 / month"
    }
  },
  {
    id: "ad-svc-108",
    title: "Same-Day Split AC Servicing, Gas Refill & Deep Jet Cleaning",
    category: "services",
    price: 599,
    priceUnit: "/visit",
    negotiable: false,
    condition: "New",
    city: "Kolkata",
    area: "Salt Lake Sector V",
    highlights: "30-Day Service Warranty • Background-Checked Technicians",
    description:
      "Reliable doorstep AC inspection, foam-jet cleaning, drain blockage clearing, and installation for Split & Window units across Salt Lake, New Town, and South Kolkata. Transparent fixed rate card shared before work begins. Morning and weekend slots open.",
    images: [],
    editorialKicker: "Verified Local Service",
    editorialHeadline: "AC Deep Cleaning & Repair",
    sellerName: "CoolCare Home Services",
    sellerSince: "2020",
    sellerVerified: true,
    phone: "+91 98300 91823",
    featured: false,
    sold: false,
    isMine: false,
    createdAt: HOURS_AGO(82),
    specs: {
      "Starting Rate": "₹599 per visit",
      "Warranty": "30-Day Service Guarantee",
      "Availability": "7 Days (8 AM – 8 PM)",
      "Coverage": "Kolkata & New Town"
    }
  },
  {
    id: "ad-svc-109",
    title: "Weekend Home Shifting & Mini-Tempo Packing Across City",
    category: "services",
    price: 2999,
    priceUnit: "/visit",
    negotiable: true,
    condition: "New",
    city: "Bengaluru",
    area: "HSR Layout",
    highlights: "1BHK–3BHK • Bubble Wrap • Careful Loading Staff",
    description:
      "Fast and careful local house shifting for apartments and PG moves within Bengaluru. Experienced 3-person crew with clean closed-body tempo, stretch wrap, and furniture blankets. Share your pickup/drop area in chat for an instant fixed quote.",
    images: [],
    editorialKicker: "Moving & Relocation",
    editorialHeadline: "Local Packing & Shifting",
    sellerName: "SafeShift Movers",
    sellerSince: "2021",
    sellerVerified: true,
    phone: "+91 99001 62045",
    featured: false,
    sold: false,
    isMine: false,
    createdAt: HOURS_AGO(104),
    specs: {
      "Service": "Packing + Loading + Transport",
      "Vehicle": "Closed-body Mini Tempo",
      "Minimum Trip": "₹2,999 local move",
      "Booking": "Instant quote via chat"
    }
  }
];
