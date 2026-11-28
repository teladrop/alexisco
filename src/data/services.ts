export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  image: string;
  heroImage: string;
  icon: string;
  includes: string[];
  benefits: string[];
  audience: string[];
  process: { step: string; title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
}

export const services: Service[] = [
  {
    slug: "residential-cleaning",
    title: "Residential Cleaning",
    shortDescription: "Thorough, professional cleaning for your home — tailored to your schedule and standards.",
    description:
      "Our residential cleaning service delivers a consistent, high-standard clean for homes of all sizes. Whether you need a regular maintenance clean or a detailed deep clean, our trained professionals handle every surface with care and precision.",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&q=80",
    icon: "Home",
    includes: [
      "Kitchen and appliance cleaning",
      "Bathroom and toilet sanitisation",
      "Bedroom vacuuming and surface wiping",
      "Living area dusting and tidying",
      "Floor mopping and vacuuming",
      "Internal window cleaning",
      "Bin emptying and liner replacement",
      "Skirting boards and light switches",
    ],
    benefits: [
      "Consistent, reliable cleaning schedule",
      "Trained and vetted professionals",
      "Eco-friendly products available",
      "Flexible booking times",
      "Detailed attention to high-traffic areas",
    ],
    audience: ["Homeowners", "Tenants", "Landlords", "Families", "Busy professionals"],
    process: [
      { step: "01", title: "Book Online", description: "Select your service, property size, and preferred date through our booking system." },
      { step: "02", title: "Confirmation", description: "We confirm your booking and assign a dedicated cleaning professional to your property." },
      { step: "03", title: "Professional Clean", description: "Our team arrives on time and completes a thorough clean to our quality standards." },
      { step: "04", title: "Quality Review", description: "We follow a detailed checklist and welcome your feedback after every visit." },
    ],
    faqs: [
      { question: "Do I need to be home during the clean?", answer: "No. Many of our clients provide access arrangements. We can discuss the best approach for your property." },
      { question: "What products do you use?", answer: "We use professional-grade cleaning products. Eco-friendly alternatives are available on request." },
      { question: "How long does a residential clean take?", answer: "Duration depends on property size. A standard 2-bedroom home typically takes 2–3 hours." },
    ],
    relatedSlugs: ["commercial-cleaning", "upholstery", "decluttering"],
  },
  {
    slug: "commercial-cleaning",
    title: "Commercial & Office Cleaning",
    shortDescription: "Maintaining a clean and professional work environment for offices and commercial spaces.",
    description:
      "We provide reliable, professional cleaning for offices, retail spaces, and commercial premises. A clean workplace reflects your brand, supports employee wellbeing, and creates a positive impression on clients and visitors.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
    icon: "Building2",
    includes: [
      "Workstation and desk cleaning",
      "Kitchen and breakroom sanitisation",
      "Toilet and washroom cleaning",
      "Floor vacuuming and mopping",
      "Reception and common area cleaning",
      "Bin emptying and waste removal",
      "Glass partitions and door cleaning",
      "Meeting room preparation",
    ],
    benefits: [
      "Flexible scheduling including out-of-hours",
      "Consistent service with dedicated teams",
      "Improves workplace hygiene and employee wellbeing",
      "Professional image for client-facing areas",
      "Compliant with commercial cleaning standards",
    ],
    audience: ["Offices", "Retail spaces", "Medical practices", "Co-working spaces", "Hospitality venues"],
    process: [
      { step: "01", title: "Site Assessment", description: "We assess your premises and understand your specific cleaning requirements." },
      { step: "02", title: "Tailored Plan", description: "We create a cleaning schedule designed around your operations and working hours." },
      { step: "03", title: "Professional Delivery", description: "Our commercial cleaning team delivers a thorough clean to agreed standards." },
      { step: "04", title: "Ongoing Management", description: "We maintain consistent quality with regular check-ins and quality assurance." },
    ],
    faqs: [
      { question: "Can you clean outside business hours?", answer: "Yes. We offer early morning, evening, and weekend cleaning to minimise disruption." },
      { question: "Do you provide cleaning supplies?", answer: "Yes, we bring all required equipment and products unless otherwise agreed." },
      { question: "Can you accommodate multiple office locations?", answer: "Yes. We can manage cleaning across multiple sites with a consistent service standard." },
    ],
    relatedSlugs: ["residential-cleaning", "concierge", "decluttering"],
  },
  {
    slug: "laundry",
    title: "Laundry Services",
    shortDescription: "Professional washing, drying and folding — handled with care for your garments and linens.",
    description:
      "Our laundry service takes the effort out of washing, drying, and organising your garments and household linens. We handle each item with the care it deserves, returning everything clean, fresh, and neatly folded or pressed.",
    image: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=1200&q=80",
    icon: "Shirt",
    includes: [
      "Washing and drying of clothing",
      "Household linen and bedding",
      "Towels and bathroom items",
      "Ironing and pressing",
      "Folding and sorting",
      "Delicate fabric care",
      "Stain pre-treatment",
    ],
    benefits: [
      "Professional garment care",
      "Saves time and effort",
      "Appropriate products for different fabrics",
      "Neatly returned, folded or pressed",
      "Flexible collection arrangements",
    ],
    audience: ["Busy households", "Professionals", "Families", "Landlords and property managers", "Hospitality providers"],
    process: [
      { step: "01", title: "Schedule & Drop Off", description: "Arrange collection or drop off your laundry at a convenient time." },
      { step: "02", title: "Assessment", description: "We review fabric types and care labels to determine appropriate treatments." },
      { step: "03", title: "Professional Laundering", description: "Items are washed, dried, and finished to a professional standard." },
      { step: "04", title: "Return", description: "Your laundry is returned folded, pressed, and ready to put away." },
    ],
    faqs: [
      { question: "Do you handle delicate fabrics?", answer: "Yes. We review care labels and treat delicate items appropriately." },
      { question: "What about ironing and pressing?", answer: "Ironing and pressing are available. Please specify when booking." },
      { question: "Can you collect and deliver?", answer: "Collection and delivery arrangements can be discussed at the time of booking." },
    ],
    relatedSlugs: ["residential-cleaning", "concierge", "upholstery"],
  },
  {
    slug: "upholstery",
    title: "Upholstery Cleaning",
    shortDescription: "Specialist cleaning for sofas, chairs and fabric furniture — restoring freshness and appearance.",
    description:
      "Over time, upholstered furniture accumulates dust, allergens, and staining. Our specialist upholstery cleaning service uses appropriate techniques and products to restore the appearance and hygiene of your sofas, chairs, and fabric items.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80",
    icon: "Sofa",
    includes: [
      "Sofa and armchair cleaning",
      "Dining chair fabric cleaning",
      "Cushion and pillow treatment",
      "Stain removal treatment",
      "Fabric deodorising",
      "Mattress cleaning and sanitising",
      "Curtain and blind cleaning",
    ],
    benefits: [
      "Extends the life of your furniture",
      "Removes allergens and bacteria",
      "Restores colour and appearance",
      "Safe for a range of fabric types",
      "Deodorises and freshens the room",
    ],
    audience: ["Homeowners", "Landlords", "Offices with upholstered furniture", "Hotels and hospitality", "Property managers"],
    process: [
      { step: "01", title: "Fabric Assessment", description: "We identify fabric type and condition to select the safest cleaning approach." },
      { step: "02", title: "Pre-Treatment", description: "Stains and soiled areas are pre-treated before the main cleaning process." },
      { step: "03", title: "Deep Clean", description: "Professional equipment extracts embedded dirt, allergens, and moisture." },
      { step: "04", title: "Drying & Finishing", description: "Furniture is left clean, fresh-smelling, and properly dried." },
    ],
    faqs: [
      { question: "Is the cleaning safe for all fabric types?", answer: "We assess fabric type before cleaning and use appropriate methods. Some specialist fabrics may require specific care." },
      { question: "How long does upholstery take to dry?", answer: "Drying time varies by fabric and method, typically 2–4 hours under normal conditions." },
      { question: "Can you remove old stains?", answer: "Many stains can be significantly reduced or removed. Results depend on the stain type and how long it has been set." },
    ],
    relatedSlugs: ["residential-cleaning", "laundry", "decluttering"],
  },
  {
    slug: "concierge",
    title: "Concierge Services",
    shortDescription: "Personal care and lifestyle support — helping you manage your property and daily priorities.",
    description:
      "Our concierge service extends beyond cleaning to provide practical support for your property and lifestyle. From home management coordination to errand assistance, we help our clients maintain an organised, well-managed living environment.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
    icon: "ConciergeBell",
    includes: [
      "Property access coordination",
      "Supplier and contractor coordination",
      "Post-holiday home preparation",
      "Guest arrival and welcome preparation",
      "Light grocery and errand support",
      "Property inspection checks",
      "Package receipt and management",
    ],
    benefits: [
      "Saves time on property management tasks",
      "Reliable, discreet service delivery",
      "Coordination across multiple service providers",
      "Professional representation at your property",
      "Flexible scope tailored to your needs",
    ],
    audience: ["Busy professionals", "Landlords", "Holiday let owners", "Frequent travellers", "Households requiring lifestyle support"],
    process: [
      { step: "01", title: "Consultation", description: "We understand your specific requirements and what ongoing support looks like for you." },
      { step: "02", title: "Service Plan", description: "We agree a scope of service, schedule, and communication preferences." },
      { step: "03", title: "Delivery", description: "Your concierge handles agreed tasks professionally and discreetly." },
      { step: "04", title: "Updates", description: "We keep you informed with regular updates and report any matters requiring attention." },
    ],
    faqs: [
      { question: "What is included in concierge services?", answer: "Services are tailored to your needs. Common tasks include property coordination, preparation, and lifestyle support errands." },
      { question: "Is this available as a one-off or ongoing service?", answer: "Both options are available. We can accommodate single occasions or ongoing support arrangements." },
      { question: "How is privacy managed?", answer: "All team members operate with full discretion. Your personal and property information is handled confidentially." },
    ],
    relatedSlugs: ["residential-cleaning", "laundry", "decluttering"],
  },
  {
    slug: "decluttering",
    title: "Decluttering & Home Organisation",
    shortDescription: "Professional home organisation and space management — creating order that lasts.",
    description:
      "Our decluttering and organisation service helps you reclaim your space. We work methodically through rooms and storage areas to sort, organise, and create a system that makes your home more functional and easier to maintain.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
    icon: "LayoutGrid",
    includes: [
      "Room-by-room decluttering",
      "Wardrobe and storage organisation",
      "Kitchen and pantry organisation",
      "Paper and document sorting",
      "Storage system setup",
      "Disposal and donation coordination",
      "Before and after documentation",
    ],
    benefits: [
      "Creates a calmer, more functional home",
      "Reduces cleaning time and effort",
      "Sustainable organisation systems",
      "Non-judgemental, supportive approach",
      "Lasting results with practical advice",
    ],
    audience: ["Homeowners wanting more order", "People moving home", "Downsizers", "Busy families", "Those managing estates or clearances"],
    process: [
      { step: "01", title: "Initial Consultation", description: "We assess the spaces you want to address and understand your goals and priorities." },
      { step: "02", title: "Sort & Declutter", description: "We work through items systematically — sorting, keeping, donating, or disposing." },
      { step: "03", title: "Organise", description: "Items are reorganised with practical systems designed to suit the way you live." },
      { step: "04", title: "Maintenance Advice", description: "We provide guidance to help you maintain the organisation going forward." },
    ],
    faqs: [
      { question: "Do you decide what gets thrown away?", answer: "No. All decisions about keeping, donating, or disposing are yours to make. We guide and support, not dictate." },
      { question: "How long does a decluttering session take?", answer: "Depends on the volume and scope. A single room typically takes 3–5 hours. Full-home projects are planned across multiple sessions." },
      { question: "Can you help with donations and disposal?", answer: "Yes. We can coordinate donation drop-offs and appropriate disposal as part of the service." },
    ],
    relatedSlugs: ["residential-cleaning", "concierge", "upholstery"],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getRelatedServices(slugs: string[]): Service[] {
  return services.filter((s) => slugs.includes(s.slug));
}
