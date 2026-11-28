export const services = [
  { title: "Residential Cleaning", href: "/services/residential-cleaning", description: "Deep cleaning for homes and apartments" },
  { title: "Commercial Cleaning", href: "/services/commercial-cleaning", description: "Office and business space cleaning" },
  { title: "Laundry Services", href: "/services/laundry", description: "Professional washing, drying and folding" },
  { title: "Upholstery Cleaning", href: "/services/upholstery", description: "Sofas, chairs and fabric furniture" },
  { title: "Concierge Services", href: "/services/concierge", description: "Personal care and lifestyle support" },
  { title: "Decluttering & Organisation", href: "/services/decluttering", description: "Home organisation and space management" },
];

export const navItems = [
  { title: "Home", href: "/" },
  { title: "Services", href: "/services", hasDropdown: true, children: services },
  { title: "About Us", href: "/about" },
  { title: "Why Choose Us", href: "/why-us" },
  { title: "Blog", href: "/blog" },
  { title: "Careers", href: "/careers" },
  { title: "Contact", href: "/contact" },
  { title: "Shop", href: "/shop" },
];
