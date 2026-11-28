export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  service: string;
  initials: string;
}

// Sample testimonials — replace with verified customer reviews before publishing
export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah M.",
    role: "Homeowner",
    content:
      "Alexis & Co transformed my home. The team was thorough, professional, and left every room looking immaculate. I've booked them for regular monthly cleans.",
    rating: 5,
    service: "Residential Cleaning",
    initials: "SM",
  },
  {
    id: "2",
    name: "James T.",
    role: "Office Manager",
    content:
      "We switched our office cleaning to Alexis & Co and the difference was immediate. Reliable, discreet, and they always deliver a consistent standard.",
    rating: 5,
    service: "Commercial Cleaning",
    initials: "JT",
  },
  {
    id: "3",
    name: "Priya K.",
    role: "Property Landlord",
    content:
      "The end-of-tenancy clean was exceptional. The property was returned in a condition that easily satisfied the inventory check. Highly recommend.",
    rating: 5,
    service: "Residential Cleaning",
    initials: "PK",
  },
  {
    id: "4",
    name: "David O.",
    role: "Business Owner",
    content:
      "Our upholstery looked brand new after Alexis & Co were done with it. Great communication throughout and an outstanding result.",
    rating: 5,
    service: "Upholstery Cleaning",
    initials: "DO",
  },
  {
    id: "5",
    name: "Emma L.",
    role: "Working Professional",
    content:
      "The laundry service is a genuine time saver. Everything comes back perfectly folded and smelling fresh. I cannot imagine going back to doing it myself.",
    rating: 5,
    service: "Laundry Services",
    initials: "EL",
  },
  {
    id: "6",
    name: "Michael A.",
    role: "Homeowner",
    content:
      "The home organisation service was exactly what I needed. The team worked methodically, listened to what I wanted, and created a system that actually works.",
    rating: 5,
    service: "Decluttering & Organisation",
    initials: "MA",
  },
];
