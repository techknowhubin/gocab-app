import type { ImageSource } from "expo-image";

// Bundled lightweight assets copied read-only from the Xplorwing web app (src/assets).
// Using static require() keeps images offline-ready and cached smoothly by expo-image.
export const photos = {
  logoLight: require("@/assets/xplorwing/brand/logo.png") as ImageSource,
  logoDark: require("@/assets/xplorwing/brand/logo-light.png") as ImageSource,
  whatsappConcierge: require("@/assets/xplorwing/brand/whatsapp-concierge.png") as ImageSource,

  // Hero & featured banners
  heroMain: require("@/assets/xplorwing/heroes/hero-xplorwing.jpg") as ImageSource,
  heroAdiyogi: require("@/assets/xplorwing/heroes/xplorwing-hero-banner-344652.jpg") as ImageSource,
  featuredExperience: require("@/assets/xplorwing/heroes/experience-featured.jpg") as ImageSource,
  featuredBike: require("@/assets/xplorwing/heroes/bike-featured.jpg") as ImageSource,
  featuredHomestay: require("@/assets/xplorwing/heroes/homestay-featured.jpg") as ImageSource,

  // Vehicles
  sedanCutout: require("@/assets/xplorwing/vehicles/sedan.png") as ImageSource,
  muvCutout: require("@/assets/xplorwing/vehicles/muv.png") as ImageSource,
  suvCutout: require("@/assets/xplorwing/vehicles/suv.png") as ImageSource,
  dzire: require("@/assets/xplorwing/vehicles/sedan-dzire.jpeg") as ImageSource,
  ertiga: require("@/assets/xplorwing/vehicles/MUV-Ertiga.jpeg") as ImageSource,
  innova: require("@/assets/xplorwing/vehicles/SUV-Innova.jpeg") as ImageSource,
  airportCab: require("@/assets/xplorwing/vehicles/airport-cabs.jpeg") as ImageSource,
  hondaCity: require("@/assets/xplorwing/vehicles/honda-city.jpg") as ImageSource,
  royalEnfield: require("@/assets/xplorwing/vehicles/royal-enfield-classic.jpg") as ImageSource,

  // Destinations
  bangalore: require("@/assets/xplorwing/destinations/bangalore.jpg") as ImageSource,
  coorg: require("@/assets/xplorwing/destinations/coorg.jpg") as ImageSource,
  gokarna: require("@/assets/xplorwing/destinations/gokarna.jpg") as ImageSource,
  mysore: require("@/assets/xplorwing/destinations/hero-mysore-palace.jpg") as ImageSource,
  hampi: require("@/assets/xplorwing/destinations/hampi-karnataka.jpg") as ImageSource,
  ooty: require("@/assets/xplorwing/destinations/ooty.jpg") as ImageSource,
  wayanad: require("@/assets/xplorwing/destinations/wayanad.jpg") as ImageSource,
  kodaikanal: require("@/assets/xplorwing/destinations/kodaikanal.jpg") as ImageSource,
  munnar: require("@/assets/xplorwing/destinations/munnar.jpg") as ImageSource,
  goa: require("@/assets/xplorwing/destinations/goa.jpg") as ImageSource,
  jaipur: require("@/assets/xplorwing/destinations/jaipur.jpg") as ImageSource,
  manali: require("@/assets/xplorwing/destinations/manali.jpg") as ImageSource,
  udaipur: require("@/assets/xplorwing/destinations/udaipur.jpg") as ImageSource,

  // Stays
  goaVilla: require("@/assets/xplorwing/stays/goa-beach-villa.jpg") as ImageSource,
  jaipurHaveli: require("@/assets/xplorwing/stays/jaipur-heritage-haveli.jpg") as ImageSource,
  manaliStay: require("@/assets/xplorwing/stays/manali-mountain-homestay.jpg") as ImageSource,
  munnarCottage: require("@/assets/xplorwing/stays/munnar-tea-cottage.jpg") as ImageSource,
} as const;

export type CategoryTarget = "cab" | "package" | "stays" | "rentals";

export type CategoryItem = {
  label: string;
  icon: string;
  photo: ImageSource | null;
  target: CategoryTarget;
};

export const categories: readonly CategoryItem[] = [
  { label: "Cabs", icon: "car", photo: photos.dzire, target: "cab" },
  { label: "Packages", icon: "briefcase.fill", photo: photos.ooty, target: "package" },
  { label: "Stays", icon: "house.fill", photo: photos.munnarCottage, target: "stays" },
  { label: "Rentals", icon: "bicycle", photo: photos.royalEnfield, target: "rentals" },
  { label: "Plan trip", icon: "sparkles", photo: null, target: "package" },
];

export type PackageItineraryDay = {
  day: string;
  title: string;
  time: string;
  detail: string;
  icon: string;
};

export type GetawayPackage = {
  id: string;
  eyebrow: string;
  category: "Weekend Escape" | "Heritage Trail" | "Day Drive" | "Forest Stay";
  title: string;
  place: string;
  duration: string;
  amount: string;
  holdAmount: string;
  priceNote: string;
  photo: ImageSource;
  overview: string;
  itinerary: readonly PackageItineraryDay[];
  included: readonly { label: string; icon: string }[];
  excluded: readonly string[];
};

export const packageCategories = [
  "All",
  "Weekend Escape",
  "Heritage Trail",
  "Day Drive",
  "Forest Stay",
] as const;
export type PackageCategory = (typeof packageCategories)[number];

export const getaways: readonly GetawayPackage[] = [
  {
    id: "mysore-ooty",
    eyebrow: "WEEKEND ESCAPE",
    category: "Weekend Escape",
    title: "Mysuru & Ooty hills",
    place: "From Bengaluru · 270 km",
    duration: "2 days · 1 night",
    amount: "₹4,999",
    holdAmount: "₹499",
    priceNote: "per person · sample fare",
    photo: photos.ooty,
    overview:
      "Leave Bengaluru early for royal Mysuru palaces, winding Nilgiri hairpin bends, misty tea gardens, and a cozy hillside stay.",
    itinerary: [
      {
        day: "Day 1",
        title: "Bengaluru to Mysuru & Ooty",
        time: "6:00 AM – Evening",
        detail:
          "Depart Bengaluru in a private cab. Pause for Mysuru Palace morning views, then climb into the Nilgiris for tea garden viewpoints and check-in.",
        icon: "sun.max",
      },
      {
        day: "Day 2",
        title: "Lakes, pine forests & return",
        time: "8:00 AM – 6:30 PM",
        detail:
          "Explore Ooty Lake, botanical gardens, and a slow hill-station lunch before a relaxed drive back to Bengaluru.",
        icon: "building.columns",
      },
    ],
    included: [
      { label: "Private AC cab from Bengaluru", icon: "car" },
      { label: "1 night at a verified homestay", icon: "house" },
      { label: "Breakfast on both mornings", icon: "fork.knife" },
      { label: "Toll, parking & driver allowance", icon: "checkmark.circle" },
    ],
    excluded: ["Lunch, dinner & personal expenses", "Entry tickets where applicable"],
  },
  {
    id: "hampi-heritage",
    eyebrow: "HERITAGE TRAIL",
    category: "Heritage Trail",
    title: "Hampi ruins & sunsets",
    place: "Karnataka · 340 km",
    duration: "2 days · 1 night",
    amount: "₹5,499",
    holdAmount: "₹499",
    priceNote: "per person · sample fare",
    photo: photos.hampi,
    overview:
      "Walk through boulder-strewn Vijayanagara temples, ancient stone chariots, and golden Tungabhadra river sunsets.",
    itinerary: [
      {
        day: "Day 1",
        title: "Temple circuit & Hemakuta sunset",
        time: "6:00 AM – Sunset",
        detail:
          "Check in near Hospet, visit Virupaksha Temple and Vittala Stone Chariot, then watch the sky turn amber over Hemakuta Hill.",
        icon: "sun.max",
      },
      {
        day: "Day 2",
        title: "Coracle ride & return drive",
        time: "7:30 AM – Evening",
        detail:
          "Enjoy a quiet morning riverside walk, optional coracle ride, local breakfast, and comfortable highway drive back.",
        icon: "building.columns",
      },
    ],
    included: [
      { label: "Private AC cab round-trip", icon: "car" },
      { label: "1 night boutique heritage stay", icon: "house" },
      { label: "Daily breakfast included", icon: "fork.knife" },
      { label: "Highway tolls & driver bata", icon: "checkmark.circle" },
    ],
    excluded: ["Local guide fee & monuments entry", "Lunch & dinner"],
  },
  {
    id: "adiyogi-evening",
    eyebrow: "DAY DRIVE",
    category: "Day Drive",
    title: "Adiyogi & misty hills",
    place: "Chikkaballapur · 62 km",
    duration: "Half-day · 6 hrs",
    amount: "₹1,699",
    holdAmount: "₹299",
    priceNote: "per cab · sample fare",
    photo: photos.heroAdiyogi,
    overview:
      "A calm evening getaway just north of Bengaluru combining Nandi foothills, Bhoga Nandeeshwara temple, and the Adiyogi light show.",
    itinerary: [
      {
        day: "Stop 1",
        title: "Bhoga Nandeeshwara Temple",
        time: "2:30 PM – 4:00 PM",
        detail:
          "Easy drive out of Bengaluru to the serene 9th-century stone temple courtyard at the base of Nandi Hills.",
        icon: "building.columns",
      },
      {
        day: "Stop 2",
        title: "Adiyogi Darshan & return",
        time: "4:30 PM – 8:30 PM",
        detail:
          "Unwind under the twilight sky for the evening sound and light display, then ride comfortably back to your doorstep.",
        icon: "sparkles",
      },
    ],
    included: [
      { label: "Private AC cab for 6 hours", icon: "car" },
      { label: "Doorstep pickup & drop in Bengaluru", icon: "mappin" },
      { label: "Toll & parking charges", icon: "checkmark.circle" },
    ],
    excluded: ["Meals & refreshments", "Personal expenses"],
  },
  {
    id: "wayanad-retreat",
    eyebrow: "FOREST STAY",
    category: "Forest Stay",
    title: "Wayanad misty escape",
    place: "Kerala · 280 km",
    duration: "3 days · 2 nights",
    amount: "₹6,999",
    holdAmount: "₹799",
    priceNote: "per person · sample fare",
    photo: photos.wayanad,
    overview:
      "Unplug inside spice-scented hills, bamboo groves, waterfalls, and calm coffee estate verandas in Wayanad.",
    itinerary: [
      {
        day: "Day 1",
        title: "Drive through Bandipur forest",
        time: "6:00 AM – Evening",
        detail:
          "Scenic drive across Bandipur reserve into Wayanad. Check in to your hillside estate and relax with fresh filter coffee.",
        icon: "sun.max",
      },
      {
        day: "Day 2",
        title: "Edakkal Caves & Banasura Dam",
        time: "9:00 AM – 5:30 PM",
        detail:
          "Full day exploring ancient petroglyphs, mist-wrapped reservoir views, and local Malabar cuisine.",
        icon: "mountain.2",
      },
      {
        day: "Day 3",
        title: "Slow morning & return",
        time: "8:00 AM – Evening",
        detail:
          "Nature trail around the plantation before checking out for your drive back to Bengaluru.",
        icon: "leaf",
      },
    ],
    included: [
      { label: "Private AC cab from Bengaluru", icon: "car" },
      { label: "2 nights coffee estate homestay", icon: "house" },
      { label: "Breakfast on all mornings", icon: "fork.knife" },
      { label: "Toll, parking & state permit", icon: "checkmark.circle" },
    ],
    excluded: ["Lunch & dinner", "Boating & sanctuary tickets"],
  },
];

export const popularDestinations = [
  { id: "ooty", name: "Ooty", state: "Tamil Nadu", tag: "Hill station", distance: "270 km", price: "₹1,499", bestTime: "Oct – Jun", photo: photos.ooty },
  { id: "wayanad", name: "Wayanad", state: "Kerala", tag: "Nature", distance: "280 km", price: "₹1,800", bestTime: "Sep – May", photo: photos.wayanad },
  { id: "munnar", name: "Munnar", state: "Kerala", tag: "Tea estates", distance: "475 km", price: "₹1,650", bestTime: "Sep – Mar", photo: photos.munnar },
  { id: "kodaikanal", name: "Kodaikanal", state: "Tamil Nadu", tag: "Lakes & hills", distance: "465 km", price: "₹1,550", bestTime: "Oct – Jun", photo: photos.kodaikanal },
  { id: "hampi", name: "Hampi", state: "Karnataka", tag: "Heritage", distance: "340 km", price: "₹1,350", bestTime: "Oct – Feb", photo: photos.hampi },
  { id: "mysuru", name: "Mysuru", state: "Karnataka", tag: "Royal city", distance: "145 km", price: "₹999", bestTime: "Year-round", photo: photos.mysore },
  { id: "goa", name: "Goa", state: "Goa", tag: "Beaches", distance: "560 km", price: "₹2,200", bestTime: "Nov – Feb", photo: photos.goa },
  { id: "jaipur", name: "Jaipur", state: "Rajasthan", tag: "Heritage", distance: "Pan-India", price: "₹1,400", bestTime: "Oct – Mar", photo: photos.jaipur },
] as const;

export const localHourlyPlans = [
  { id: "4h", label: "4 hrs · 40 km", price: "from ₹1,100" },
  { id: "8h", label: "8 hrs · 80 km", price: "from ₹2,100" },
  { id: "12h", label: "12 hrs · 120 km", price: "from ₹3,000" },
] as const;

export const quickRides = [
  {
    id: "airport",
    label: "Airport",
    detail: "Up to 35 km · Sedan",
    price: "₹1,099",
    rideType: "Airport",
    icon: "airplane",
  },
  {
    id: "local",
    label: "Local · 4 hours",
    detail: "40 km · Sedan",
    price: "₹1,100",
    rideType: "Local Hourly",
    icon: "car",
  },
  {
    id: "outstation",
    label: "Outstation",
    detail: "Round-trip · Sedan",
    price: "₹13/km",
    rideType: "Outstation",
    icon: "map",
  },
] as const;

export const rideTypes = ["Local Hourly", "Airport", "Outstation"] as const;
export type RideType = (typeof rideTypes)[number];

export const vehicles = [
  {
    id: "sedan",
    name: "Sedan",
    models: "Dzire, Etios or similar",
    people: "Up to 3 people",
    seats: 3,
    luggage: "2 bags",
    photo: photos.sedanCutout,
    icon: "car",
  },
  {
    id: "muv",
    name: "MUV",
    models: "Ertiga, Rumion or similar",
    people: "Up to 5 people",
    seats: 5,
    luggage: "4 bags",
    photo: photos.muvCutout,
    icon: "car",
  },
  {
    id: "suv",
    name: "SUV",
    models: "Innova Crysta or similar",
    people: "Up to 7 people",
    seats: 7,
    luggage: "5 bags",
    photo: photos.suvCutout,
    icon: "car",
  },
] as const;

export type StayTag = "Homestay" | "Self-drive" | "Bike";

export type StayRentalItem = {
  id: string;
  title: string;
  location: string;
  detail: string;
  type: StayTag;
  price: string;
  numericPrice: number;
  priceUnit: string;
  rating: string;
  photo: ImageSource | null;
  icon: string;
  description: string;
  highlights: readonly string[];
  amenities: readonly { label: string; icon: string }[];
  rules: readonly string[];
};

export const stayFilters = ["All", "Homestay", "Self-drive", "Bike"] as const;
export type StayFilter = (typeof stayFilters)[number];

export const staysAndRentals: readonly StayRentalItem[] = [
  {
    id: "munnar-tea-cottage",
    title: "Munnar Tea Cottage",
    location: "Munnar, Kerala",
    detail: "Munnar · Breakfast included",
    type: "Homestay",
    price: "₹3,200",
    numericPrice: 3200,
    priceUnit: "per night · sample",
    rating: "4.9",
    photo: photos.munnarCottage,
    icon: "house",
    description:
      "A quiet hillside cottage overlooking rolling tea gardens with a private sit-out, home-cooked South Indian breakfast, and cool mist all morning.",
    highlights: ["2–4 guests", "Breakfast incl.", "Mountain view"],
    amenities: [
      { label: "Free Wi-Fi", icon: "wifi" },
      { label: "Breakfast", icon: "fork.knife" },
      { label: "Free parking", icon: "car" },
      { label: "Garden veranda", icon: "leaf" },
    ],
    rules: ["Check-in after 1:00 PM · Check-out 11:00 AM", "Valid government ID required at check-in"],
  },
  {
    id: "honda-city-self-drive",
    title: "Honda City Automatic",
    location: "Indiranagar, Bengaluru",
    detail: "Indiranagar · Unlimited km option",
    type: "Self-drive",
    price: "₹2,400",
    numericPrice: 2400,
    priceUnit: "per day · sample",
    rating: "4.8",
    photo: photos.hondaCity,
    icon: "car",
    description:
      "Clean, well-maintained automatic sedan ideal for highway weekend escapes and smooth city drives with spacious boot room.",
    highlights: ["5 seats", "Automatic", "FASTag ready"],
    amenities: [
      { label: "AC & Bluetooth", icon: "speaker.wave.2" },
      { label: "Doorstep delivery", icon: "mappin" },
      { label: "24/7 roadside help", icon: "shield" },
      { label: "Clean interior", icon: "sparkles" },
    ],
    rules: ["Valid driving licence (KYC) required", "Fuel: return at the same level as pickup"],
  },
  {
    id: "goa-beach-villa",
    title: "Goa Palm Courtyard Villa",
    location: "Anjuna, Goa",
    detail: "Anjuna · Pool & garden",
    type: "Homestay",
    price: "₹4,950",
    numericPrice: 4950,
    priceUnit: "per night · sample",
    rating: "4.9",
    photo: photos.goaVilla,
    icon: "house",
    description:
      "Airy tropical courtyard villa minutes from Anjuna cafés and shoreline, surrounded by palms and a shaded lounge deck.",
    highlights: ["Up to 6 guests", "Private deck", "Near beach"],
    amenities: [
      { label: "Free Wi-Fi", icon: "wifi" },
      { label: "Pool access", icon: "figure.pool.swim" },
      { label: "Air conditioning", icon: "wind" },
      { label: "Free parking", icon: "car" },
    ],
    rules: ["Check-in 2:00 PM · Check-out 11:00 AM", "Quiet hours after 10:30 PM"],
  },
  {
    id: "innova-self-drive",
    title: "Innova Touring Self-Drive",
    location: "Koramangala, Bengaluru",
    detail: "Koramangala · 7 seater",
    type: "Self-drive",
    price: "₹4,400",
    numericPrice: 4400,
    priceUnit: "per day · sample",
    rating: "4.9",
    photo: photos.innova,
    icon: "car",
    description:
      "Family-sized 7-seater built for long Karnataka and Kerala road trips with ample luggage space and dual-zone AC.",
    highlights: ["7 seats", "Manual / AT", "Highway ready"],
    amenities: [
      { label: "Dual AC", icon: "wind" },
      { label: "5 large bags", icon: "bag" },
      { label: "24/7 support", icon: "shield" },
      { label: "Easy pickup", icon: "mappin" },
    ],
    rules: ["Valid driving licence & Aadhaar KYC required", "Interstate permit details shared on confirmation"],
  },
  {
    id: "re-classic-bike",
    title: "Royal Enfield Classic 350",
    location: "HSR Layout, Bengaluru",
    detail: "HSR Layout · Helmet included",
    type: "Bike",
    price: "₹1,150",
    numericPrice: 1150,
    priceUnit: "per day · sample",
    rating: "4.8",
    photo: photos.royalEnfield,
    icon: "bicycle",
    description:
      "Iconic cruiser serviced before every trip — smooth torque for Nandi Hills sunrise rides or weekend loops around Bengaluru.",
    highlights: ["350 cc", "2 helmets", "Well serviced"],
    amenities: [
      { label: "ISI helmet incl.", icon: "shield" },
      { label: "Phone mount", icon: "iphone" },
      { label: "Flexible return", icon: "clock" },
      { label: "HSR pickup", icon: "mappin" },
    ],
    rules: ["Valid 2-wheeler driving licence required", "Original ID not held — digital KYC only"],
  },
  {
    id: "jaipur-haveli",
    title: "Jaipur Heritage Haveli",
    location: "Pink City, Jaipur",
    detail: "Pink City · Courtyard stay",
    type: "Homestay",
    price: "₹3,750",
    numericPrice: 3750,
    priceUnit: "per night · sample",
    rating: "4.7",
    photo: photos.jaipurHaveli,
    icon: "house",
    description:
      "Restored sandstone haveli with arched verandas, rooftop sunset seating, and warm Rajasthani hospitality near old-city bazaars.",
    highlights: ["2–3 guests", "Rooftop terrace", "Heritage feel"],
    amenities: [
      { label: "Free Wi-Fi", icon: "wifi" },
      { label: "Breakfast", icon: "fork.knife" },
      { label: "Air conditioning", icon: "wind" },
      { label: "Local guides", icon: "map" },
    ],
    rules: ["Check-in 12:30 PM · Check-out 11:00 AM", "Government photo ID required"],
  },
];

export const packageSummary = {
  id: "mysore-ooty",
  eyebrow: "SIGNATURE GETAWAY",
  title: "Mysuru & Ooty Hills Escape",
  subtitle: "2 days · 1 night from Bengaluru",
  price: "₹4,999",
  priceNote: "per person · sample fare",
  holdAmount: "₹499",
  photo: photos.ooty,
  overview:
    "Leave Bengaluru early for royal Mysuru palaces, winding Nilgiri hairpin bends, misty tea gardens, and a cozy hillside stay.",
} as const;

export const packageDays = [
  {
    day: "Day 1",
    title: "Bengaluru to Mysuru & Ooty",
    time: "6:00 AM – Evening",
    detail:
      "Depart Bengaluru in a private cab. Pause for Mysuru Palace morning views, then climb into the Nilgiris for tea garden viewpoints and check-in.",
    icon: "sun.max",
  },
  {
    day: "Day 2",
    title: "Lakes, pine forests & return",
    time: "8:00 AM – 6:30 PM",
    detail:
      "Explore Ooty Lake, botanical gardens, and a slow hill-station lunch before a relaxed drive back to Bengaluru.",
    icon: "building.columns",
  },
] as const;

export const includedItems = [
  { label: "Private AC cab from Bengaluru", icon: "car" },
  { label: "1 night at a verified homestay", icon: "house" },
  { label: "Breakfast on both mornings", icon: "fork.knife" },
  { label: "Toll, parking & driver allowance", icon: "checkmark.circle" },
] as const;

export const excludedItems = [
  "Lunch, dinner & personal expenses",
  "Entry tickets where applicable",
] as const;

export type BookingStatusKey =
  | "requested"
  | "driver_assigned"
  | "arriving"
  | "started"
  | "completed";

export const bookingTimelineSteps: readonly {
  key: BookingStatusKey;
  title: string;
  subtitle: string;
}[] = [
  { key: "requested", title: "Requested", subtitle: "Trip request received" },
  { key: "driver_assigned", title: "Driver assigned", subtitle: "Chauffeur matched near you" },
  { key: "arriving", title: "Arriving", subtitle: "On the way to pickup point" },
  { key: "started", title: "Started", subtitle: "OTP verified · Enjoy the ride" },
  { key: "completed", title: "Completed", subtitle: "Arrived at destination" },
];

export const activeDriver = {
  name: "Arjun Rao",
  rating: "4.9",
  trips: "1,420 trips",
  vehicle: "Maruti Dzire · Pearl White",
  plate: "KA 01 MJ 4829",
  eta: "4 mins away",
  otp: "4829",
  pickup: "Indiranagar 100 Feet Rd",
  drop: "Kempegowda International Airport",
  bookingId: "XW-2048",
} as const;

export const bookings = [
  {
    id: "XW-2048",
    title: "Airport cab · Sedan",
    detail: "Indiranagar → Bengaluru Airport",
    date: "Today · 6:20 AM",
    price: "₹999",
    status: "Driver assigned",
    state: "active" as const,
    icon: "airplane",
  },
  {
    id: "XW-1934",
    title: "Mysuru & Ooty weekend escape",
    detail: "Bengaluru · 2 travelers",
    date: "8 Dec 2026",
    price: "₹9,998",
    status: "Completed",
    state: "completed" as const,
    icon: "mountain.2",
  },
  {
    id: "XW-1821",
    title: "Munnar Tea Cottage",
    detail: "Munnar · 1 night",
    date: "25 Nov 2026",
    price: "₹3,200",
    status: "Completed",
    state: "completed" as const,
    icon: "house",
  },
] as const;

export const offers = [
  {
    id: "first-ride",
    eyebrow: "FIRST RIDE",
    title: "A calmer airport run",
    detail: "Sample 10% off your first cab booking from Bengaluru.",
    code: "WINGFIRST",
    icon: "car",
  },
  {
    id: "weekend",
    eyebrow: "WEEKEND SPECIAL",
    title: "Make the weekend longer",
    detail: "Sample ₹500 off select 2-day getaway packages.",
    code: "WEEKEND500",
    icon: "mountain.2",
  },
  {
    id: "stay-credit",
    eyebrow: "STAYS & RENTALS",
    title: "Bonus Wing Credits",
    detail: "Earn sample credits when you bundle a stay with a self-drive car.",
    code: "STAYWING",
    icon: "sparkles",
  },
] as const;

export const roles = ["Traveler", "Host", "Partner", "Organizer"] as const;
export type AppRole = (typeof roles)[number];

export const profileData = {
  name: "Meera Nair",
  email: "meera.nair@example.com",
  phone: "+91 98450 •••••",
  city: "Bengaluru, India",
  initials: "MN",
  wingCredits: "1,250",
  kycStatus: "Verified",
  language: "English (India)",
  referralCode: "XPLOR-MEERA",
  completionPercent: 85,
  savedTravellersCount: 2,
  couponsCount: 3,
} as const;

export const partnerEarnings = [
  { id: "pending", label: "Pending", value: "₹8,400", note: "Sample" },
  { id: "approved", label: "Approved", value: "₹14,250", note: "Sample" },
  { id: "paid", label: "Paid", value: "₹42,900", note: "Sample" },
] as const;

export const partnerBookings = [
  { id: "XW-2048", service: "Airport cab", date: "24 Dec 2026", value: "₹999", status: "Active" },
  { id: "XW-2031", service: "Outstation · SUV", date: "21 Dec 2026", value: "₹4,800", status: "Approved" },
  { id: "XW-2019", service: "Weekend package", date: "18 Dec 2026", value: "₹4,999", status: "Paid" },
  { id: "XW-1994", service: "Self-drive rental", date: "12 Dec 2026", value: "₹2,400", status: "Paid" },
] as const;

export const driverTripAlert = {
  id: "REQ-904",
  service: "Airport · Sedan",
  pickupDistance: "1.8 km away",
  pickupArea: "Koramangala 4th Block",
  dropArea: "Kempegowda Intl Airport",
  fare: "₹1,050",
  countdownSeconds: 15,
} as const;

export const walletTransactions = [
  {
    id: "TX-101",
    title: "Welcome bonus credit",
    date: "20 Dec 2026",
    amount: "+₹500",
    kind: "credit" as const,
    note: "Expires 31 Mar 2027 · sample",
  },
  {
    id: "TX-102",
    title: "Referral reward · Rahul",
    date: "14 Dec 2026",
    amount: "+₹1,000",
    kind: "credit" as const,
    note: "Completed first trip · sample",
  },
  {
    id: "TX-103",
    title: "Applied on Airport Cab XW-1934",
    date: "08 Dec 2026",
    amount: "-₹250",
    kind: "debit" as const,
    note: "Trip discount · sample",
  },
] as const;

export const referralSteps = [
  {
    step: "1",
    title: "Share your invite code",
    detail: "Send XPLOR-MEERA to friends travelling from Bengaluru.",
  },
  {
    step: "2",
    title: "They book their first trip",
    detail: "Valid on airport cabs, packages, stays or self-drive rentals.",
  },
  {
    step: "3",
    title: "Earn Wing Credits",
    detail: "Sample ₹500 credited after their trip completes.",
  },
] as const;

export const initialSavedTravellers = [
  { id: "tr-1", name: "Meera Nair", relation: "Primary", age: "29", phone: "+91 98450 ••410" },
  { id: "tr-2", name: "Rohan Nair", relation: "Family", age: "32", phone: "+91 98450 ••821" },
] as const;

export const kycDocuments = [
  {
    id: "aadhaar",
    name: "Aadhaar Card",
    detail: "Masked ID: XXXX-XXXX-4821",
    status: "Verified" as const,
    icon: "shield",
  },
  {
    id: "dl",
    name: "Driving Licence",
    detail: "KA01 2019 ••••419 · 2W & 4W",
    status: "Verified" as const,
    icon: "car",
  },
  {
    id: "pan",
    name: "PAN Card",
    detail: "Optional for partner payouts",
    status: "Pending" as const,
    icon: "doc.text",
  },
] as const;

export const hostMetrics = [
  { id: "listings", label: "Listings", value: "3", note: "Active" },
  { id: "checkins", label: "Upcoming", value: "5", note: "Bookings" },
  { id: "revenue", label: "Earnings", value: "₹28,400", note: "Sample" },
] as const;

export const hostListings = [
  {
    id: "hl-1",
    title: "Munnar Tea Cottage",
    type: "Homestay",
    price: "₹3,200 / night",
    status: "Live" as const,
    photo: photos.munnarCottage,
  },
  {
    id: "hl-2",
    title: "Honda City Automatic",
    type: "Self-drive",
    price: "₹2,400 / day",
    status: "Live" as const,
    photo: photos.hondaCity,
  },
  {
    id: "hl-3",
    title: "Royal Enfield Classic 350",
    type: "Bike",
    price: "₹1,150 / day",
    status: "Paused" as const,
    photo: photos.royalEnfield,
  },
] as const;

export const flocksList = [
  {
    id: "fl-1",
    title: "Founders Sunrise Ride · Nandi",
    destination: "Nandi Hills · Karnataka",
    date: "Sun, 28 Dec",
    price: "₹999",
    joined: 11,
    capacity: 15,
    tag: "Ride" as const,
    photo: photos.heroAdiyogi,
  },
  {
    id: "fl-2",
    title: "Wayanad Long Weekend Flock",
    destination: "Wayanad · Kerala",
    date: "10–12 Jan",
    price: "₹6,499",
    joined: 8,
    capacity: 12,
    tag: "Group trip" as const,
    photo: photos.wayanad,
  },
  {
    id: "fl-3",
    title: "Hampi Photography Trail",
    destination: "Hampi · Karnataka",
    date: "17–18 Jan",
    price: "₹5,200",
    joined: 6,
    capacity: 10,
    tag: "Heritage" as const,
    photo: photos.hampi,
  },
] as const;
