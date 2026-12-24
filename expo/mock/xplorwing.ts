import nandiHills from "@/assets/brand/nandi-hills.webp.asset.json";
import bhogaNandeeshwara from "@/assets/brand/bhoga-nandeeshwara.webp.asset.json";
import ishaChikkaballapur from "@/assets/brand/isha-chikkaballapur.jpg.asset.json";
import dzire from "@/assets/brand/dzire.jpg.asset.json";
import ertiga from "@/assets/brand/ertiga.png.asset.json";
import innova from "@/assets/brand/innova.jpg.asset.json";
import logoDark from "@/assets/brand/xplorwing-mark-dark.png.asset.json";
import logoLight from "@/assets/brand/xplorwing-mark-light.png.asset.json";

export const photos = {
  logoLight: logoLight.url,
  logoDark: logoDark.url,
  nandi: nandiHills.url,
  bhoga: bhogaNandeeshwara.url,
  isha: ishaChikkaballapur.url,
  dzire: dzire.url,
  ertiga: ertiga.url,
  innova: innova.url,
} as const;

export const categories = [
  { label: "Cabs", icon: "car", target: "cab" },
  { label: "Packages", icon: "briefcase.fill", target: "package" },
  { label: "Stays", icon: "house.fill", target: "stays" },
  { label: "Rentals", icon: "car.fill", target: "stays" },
  { label: "Plan my trip", icon: "sparkles", target: "package" },
] as const;

export const getaways = [
  {
    id: "nandi-weekend",
    title: "Weekend escapes from Bengaluru",
    place: "Nandi Hills · 60 km",
    amount: "₹2,499",
    photo: photos.nandi,
  },
  {
    id: "bhoga-day",
    title: "A quieter kind of day out",
    place: "Bhoga Nandeeshwara",
    amount: "₹1,899",
    photo: photos.bhoga,
  },
] as const;

export const quickRides = [
  { id: "airport", label: "Airport", detail: "From Bengaluru", price: "₹999", icon: "airplane" },
  { id: "local", label: "Local · 4 hours", detail: "City at your pace", price: "₹1,399", icon: "car" },
  { id: "outstation", label: "Outstation", detail: "One-way journeys", price: "₹12 / km", icon: "map" },
] as const;

export const vehicles = [
  { id: "sedan", name: "Sedan", people: "Up to 3 people", luggage: "2 bags", photo: photos.dzire, icon: "car" },
  { id: "muv", name: "MUV", people: "Up to 5 people", luggage: "4 bags", photo: photos.ertiga, icon: "car" },
  { id: "suv", name: "SUV", people: "Up to 7 people", luggage: "5 bags", photo: photos.innova, icon: "car" },
] as const;

export const staysAndRentals = [
  {
    id: "hillside-homestay",
    title: "Nandi Nest",
    detail: "Nandi Hills · Homestay",
    type: "Homestay",
    price: "₹3,200",
    priceUnit: "per night · sample",
    rating: "4.9",
    photo: photos.nandi,
    icon: "house",
  },
  {
    id: "dzire-self-drive",
    title: "Dzire · self-drive",
    detail: "Bengaluru · Daily rental",
    type: "Self-drive",
    price: "₹2,100",
    priceUnit: "per day · sample",
    rating: "4.8",
    photo: photos.dzire,
    icon: "car",
  },
  {
    id: "temple-stay",
    title: "Stone Courtyard Stay",
    detail: "Near Bhoga Nandeeshwara",
    type: "Homestay",
    price: "₹2,750",
    priceUnit: "per night · sample",
    rating: "4.7",
    photo: photos.bhoga,
    icon: "house",
  },
  {
    id: "city-bike",
    title: "Bengaluru city bike",
    detail: "Bengaluru · Flexible pickup",
    type: "Bike",
    price: "₹650",
    priceUnit: "per day · sample",
    rating: "4.6",
    photo: null,
    icon: "bicycle",
  },
] as const;

export const packageDays = [
  {
    day: "Day 1",
    title: "The road to the hills",
    detail: "Leave Bengaluru early, then pause for breakfast before the Nandi Hills climb.",
    icon: "sun.max",
  },
  {
    day: "Day 2",
    title: "Temples & slow mornings",
    detail: "Visit Bhoga Nandeeshwara, enjoy a relaxed lunch, and return by late afternoon.",
    icon: "building.columns",
  },
] as const;

export const includedItems = [
  { label: "Private cab from Bengaluru", icon: "car" },
  { label: "One night at a local homestay", icon: "house" },
  { label: "Breakfast on both mornings", icon: "fork.knife" },
] as const;

export const bookings = [
  { id: "XW-2048", title: "Airport cab", detail: "Indiranagar → Bengaluru Airport", date: "Today · 6:20 AM", status: "Driver assigned", icon: "airplane" },
  { id: "XW-1934", title: "Nandi Hills day trip", detail: "Bengaluru · 2 guests", date: "8 Dec 2026", status: "Completed", icon: "mountain.2" },
  { id: "XW-1821", title: "City stay", detail: "Bengaluru · 1 night", date: "25 Nov 2026", status: "Completed", icon: "house" },
] as const;

export const offers = [
  { id: "first-ride", title: "A little more room to roam", detail: "Save 10% on a sample first cab booking.", code: "WINGFIRST", icon: "car" },
  { id: "weekend", title: "Make the weekend longer", detail: "Sample ₹500 off select getaway packages.", code: "WEEKEND500", icon: "mountain.2" },
] as const;

export const roles = ["Traveler", "Host", "Partner", "Organizer"] as const;
export const stayFilters = ["All", "Homestay", "Self-drive", "Bike"] as const;
export const rideTypes = ["Local hourly", "Airport", "Outstation"] as const;