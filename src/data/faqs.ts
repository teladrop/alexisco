export interface FAQ {
  question: string;
  answer: string;
  category: string;
}

export const faqCategories = [
  "General Information",
  "Booking & Scheduling",
  "Residential Cleaning",
  "Commercial Cleaning",
  "Laundry",
  "Upholstery",
  "Payments",
  "Cancellations",
  "Service Coverage",
];

export const faqs: FAQ[] = [
  // General
  {
    category: "General Information",
    question: "What is Alexis & Co?",
    answer: "Alexis & Co is a professional cleaning and property care company providing residential cleaning, commercial cleaning, laundry, upholstery, concierge, and home organisation services.",
  },
  {
    category: "General Information",
    question: "Are your cleaning professionals vetted?",
    answer: "Yes. All team members go through a thorough vetting process before joining our team. Your home and property are in trusted hands.",
  },
  {
    category: "General Information",
    question: "Do you bring your own equipment and products?",
    answer: "Yes. We bring all required equipment and professional-grade cleaning products. Eco-friendly alternatives are available on request.",
  },
  {
    category: "General Information",
    question: "Are you insured?",
    answer: "Yes. Alexis & Co carries appropriate business insurance covering our cleaning operations. Details are available on request.",
  },
  // Booking
  {
    category: "Booking & Scheduling",
    question: "How do I book a service?",
    answer: "You can book through our online booking form, or contact us directly by phone or email. We will confirm your booking and assign a team to your property.",
  },
  {
    category: "Booking & Scheduling",
    question: "How far in advance do I need to book?",
    answer: "We recommend booking at least 48 hours in advance. For regular cleaning schedules, we can agree standing appointments to suit your routine.",
  },
  {
    category: "Booking & Scheduling",
    question: "Can I book a one-off clean or do I need a contract?",
    answer: "Both options are available. You can book a single clean or arrange a regular schedule. There is no requirement for a long-term contract for most services.",
  },
  {
    category: "Booking & Scheduling",
    question: "Do you offer same-day or emergency cleaning?",
    answer: "Subject to availability, we may be able to accommodate urgent requests. Contact us directly to discuss.",
  },
  // Residential
  {
    category: "Residential Cleaning",
    question: "What does a standard residential clean include?",
    answer: "A standard clean covers kitchens, bathrooms, bedrooms, living areas, vacuuming, mopping, surface wiping, and bin emptying. Full details are confirmed at the time of booking.",
  },
  {
    category: "Residential Cleaning",
    question: "Do I need to be home when the cleaners arrive?",
    answer: "No. Many clients arrange key access or a lockbox. We can discuss the most practical arrangement for your property.",
  },
  {
    category: "Residential Cleaning",
    question: "Can I request a deep clean instead of a maintenance clean?",
    answer: "Yes. Deep cleans are available for moves, post-tenancy, seasonal cleaning, or when a more thorough approach is required.",
  },
  // Commercial
  {
    category: "Commercial Cleaning",
    question: "Do you clean outside of normal business hours?",
    answer: "Yes. We offer early morning, evening, and weekend cleaning to minimise disruption to your operations.",
  },
  {
    category: "Commercial Cleaning",
    question: "Can you manage multiple office locations?",
    answer: "Yes. We can coordinate cleaning across multiple commercial premises with a consistent quality standard.",
  },
  {
    category: "Commercial Cleaning",
    question: "Do you provide cleaning contracts for businesses?",
    answer: "Yes. We offer service agreements for commercial clients. Please contact us to discuss your requirements.",
  },
  // Laundry
  {
    category: "Laundry",
    question: "What types of laundry do you handle?",
    answer: "We handle clothing, bedding, towels, household linens, and other fabric items. Delicate fabrics are assessed and treated appropriately.",
  },
  {
    category: "Laundry",
    question: "Do you offer collection and delivery?",
    answer: "Collection and delivery arrangements can be discussed at the time of booking.",
  },
  {
    category: "Laundry",
    question: "Can you iron and press garments?",
    answer: "Yes. Ironing and pressing are available. Please specify this when booking.",
  },
  // Upholstery
  {
    category: "Upholstery",
    question: "What types of furniture can you clean?",
    answer: "We clean sofas, armchairs, dining chairs, mattresses, cushions, curtains, and other fabric-upholstered items.",
  },
  {
    category: "Upholstery",
    question: "Is the cleaning safe for all fabric types?",
    answer: "We assess fabric type before beginning. We use appropriate methods for each material. Some very specialist fabrics may require specific care or exclusion.",
  },
  {
    category: "Upholstery",
    question: "How long does upholstery take to dry?",
    answer: "Drying time depends on fabric type and cleaning method. Most items dry within 2–4 hours under normal conditions.",
  },
  // Payments
  {
    category: "Payments",
    question: "How do I pay for services?",
    answer: "Payment details are confirmed at the time of booking. We will provide clear information on accepted payment methods.",
  },
  {
    category: "Payments",
    question: "Do you charge upfront?",
    answer: "Payment terms vary by service type. This will be clearly communicated before work commences.",
  },
  {
    category: "Payments",
    question: "Are quotes provided before the service?",
    answer: "Yes. We provide clear pricing or quotations before confirming any booking. There are no hidden charges.",
  },
  // Cancellations
  {
    category: "Cancellations",
    question: "What is your cancellation policy?",
    answer: "We ask for reasonable notice if you need to cancel or reschedule. Full cancellation terms are provided with your booking confirmation.",
  },
  {
    category: "Cancellations",
    question: "Can I reschedule my appointment?",
    answer: "Yes. Subject to availability, appointments can be rescheduled with reasonable notice.",
  },
  // Coverage
  {
    category: "Service Coverage",
    question: "Which areas do you cover?",
    answer: "Our service area will be confirmed here once business coverage details are supplied. Please contact us directly to confirm availability in your location.",
  },
  {
    category: "Service Coverage",
    question: "Do you travel outside your standard coverage area?",
    answer: "In some circumstances we may be able to accommodate requests outside our standard area. Contact us to discuss.",
  },
];
