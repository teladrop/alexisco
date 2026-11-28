export interface Job {
  slug: string;
  title: string;
  department: string;
  employmentType: "Full-time" | "Part-time" | "Flexible";
  location: string;
  locationType: "On-site" | "Remote" | "Hybrid";
  summary: string;
  description: string;
  responsibilities: string[];
  qualifications: string[];
  skills: string[];
  deadline?: string;
  isOpen: boolean;
}

// Sample positions — these are illustrative listings. Actual vacancies will be confirmed by the business.
export const jobs: Job[] = [
  {
    slug: "professional-cleaner",
    title: "Professional Cleaner",
    department: "Cleaning Operations",
    employmentType: "Full-time",
    location: "Various Client Locations",
    locationType: "On-site",
    summary: "We are looking for a skilled, reliable professional cleaner to join our residential and commercial cleaning teams.",
    description:
      "As a Professional Cleaner at Alexis & Co, you will deliver high-quality cleaning services to our residential and commercial clients. You will represent the Alexis & Co standard on every visit, ensuring clients receive a consistent, professional experience.",
    responsibilities: [
      "Carry out residential and commercial cleaning to Alexis & Co standards",
      "Follow cleaning checklists and service specifications",
      "Handle cleaning equipment and products correctly and safely",
      "Maintain a professional and courteous approach with clients",
      "Report any property concerns or access issues promptly",
      "Complete jobs within allocated timeframes",
    ],
    qualifications: [
      "Previous cleaning experience preferred",
      "Ability to work independently and as part of a team",
      "Reliable, punctual, and detail-oriented",
      "Good communication skills",
    ],
    skills: ["Attention to detail", "Time management", "Physical fitness for the role", "Reliability", "Professional presentation"],
    isOpen: true,
  },
  {
    slug: "housekeeping-assistant",
    title: "Housekeeping Assistant",
    department: "Cleaning Operations",
    employmentType: "Part-time",
    location: "Various Client Locations",
    locationType: "On-site",
    summary: "Support our cleaning teams in delivering outstanding housekeeping services for residential clients.",
    description:
      "The Housekeeping Assistant role supports our lead cleaners in delivering residential housekeeping services. This is an excellent entry-level opportunity for someone who takes pride in their work and wants to develop a career in professional cleaning services.",
    responsibilities: [
      "Assist lead cleaners with domestic and residential tasks",
      "Perform general housekeeping duties including vacuuming, mopping, and surface cleaning",
      "Support laundry and linen management when required",
      "Maintain tidiness and organisation of client spaces",
      "Follow health and safety procedures",
    ],
    qualifications: [
      "No formal qualifications required",
      "Previous housekeeping or domestic experience is advantageous",
      "Willingness to learn and follow instruction",
    ],
    skills: ["Reliability", "Attention to detail", "Team player", "Physical stamina", "Positive attitude"],
    isOpen: true,
  },
  {
    slug: "laundry-attendant",
    title: "Laundry Attendant",
    department: "Laundry Services",
    employmentType: "Part-time",
    location: "Service Operations Centre",
    locationType: "On-site",
    summary: "Handle the professional laundering, pressing, and return of client garments and household linens.",
    description:
      "As a Laundry Attendant, you will be responsible for processing client laundry to a high standard, including washing, drying, folding, pressing, and packaging items for return.",
    responsibilities: [
      "Sort, wash, dry, fold, and press client garments and linens",
      "Identify fabric types and apply correct care procedures",
      "Treat stains and prepare delicate items appropriately",
      "Ensure items are labelled correctly and returned to the right client",
      "Maintain laundry equipment in a clean and operational condition",
    ],
    qualifications: [
      "Experience handling laundry in a professional or domestic setting preferred",
      "Knowledge of fabric care requirements",
    ],
    skills: ["Fabric care knowledge", "Organisation", "Attention to detail", "Physical stamina", "Reliability"],
    isOpen: true,
  },
  {
    slug: "upholstery-cleaning-specialist",
    title: "Upholstery Cleaning Specialist",
    department: "Specialist Cleaning",
    employmentType: "Full-time",
    location: "Various Client Locations",
    locationType: "On-site",
    summary: "Deliver specialist upholstery and fabric cleaning services to residential and commercial clients.",
    description:
      "The Upholstery Cleaning Specialist delivers professional fabric and upholstery cleaning services using appropriate equipment and techniques. This role requires specialist knowledge of fabric types, cleaning methods, and stain treatment.",
    responsibilities: [
      "Assess upholstered items and identify appropriate cleaning methods",
      "Operate specialist upholstery cleaning equipment",
      "Apply stain treatment and pre-cleaning preparation",
      "Complete cleaning to a high standard with minimal disruption to clients",
      "Maintain and care for specialist cleaning equipment",
    ],
    qualifications: [
      "Experience in upholstery or specialist fabric cleaning preferred",
      "Knowledge of different fabric types and appropriate cleaning methods",
      "Ability to operate professional cleaning equipment",
    ],
    skills: ["Specialist fabric knowledge", "Attention to detail", "Physical stamina", "Client communication", "Equipment operation"],
    isOpen: true,
  },
  {
    slug: "concierge-assistant",
    title: "Concierge Assistant",
    department: "Concierge Services",
    employmentType: "Flexible",
    location: "Various Client Locations",
    locationType: "On-site",
    summary: "Provide professional concierge support and lifestyle assistance to our clients.",
    description:
      "The Concierge Assistant provides practical, professional support to our clients, helping them manage property-related tasks, coordinate services, and handle lifestyle errands. This role demands exceptional reliability, discretion, and communication.",
    responsibilities: [
      "Provide property coordination and management support",
      "Coordinate with suppliers and service providers on behalf of clients",
      "Manage property access, preparation, and inspection tasks",
      "Handle light errand and lifestyle support tasks",
      "Maintain clear communication with clients and the Alexis & Co team",
    ],
    qualifications: [
      "Previous experience in a service, hospitality, or personal assistant role preferred",
      "Excellent communication and interpersonal skills",
      "High level of discretion and professionalism",
      "Ability to work independently and manage time effectively",
    ],
    skills: ["Discretion", "Organisation", "Communication", "Problem solving", "Reliability"],
    isOpen: true,
  },
  {
    slug: "cleaning-supervisor",
    title: "Cleaning Supervisor",
    department: "Operations",
    employmentType: "Full-time",
    location: "Various Locations",
    locationType: "On-site",
    summary: "Lead and supervise cleaning teams to ensure delivery of consistent, high-quality services.",
    description:
      "As a Cleaning Supervisor, you will be responsible for leading and managing cleaning teams across multiple client locations. You will ensure quality standards are maintained, team members are supported, and client expectations are met consistently.",
    responsibilities: [
      "Supervise and support cleaning team members on site",
      "Conduct quality checks and inspections",
      "Manage scheduling and team deployment across client locations",
      "Address client feedback and service issues promptly",
      "Support the induction and training of new team members",
      "Report to operations management regularly",
    ],
    qualifications: [
      "Previous supervisory or team leader experience in a cleaning or service environment",
      "Strong knowledge of cleaning standards and procedures",
      "Excellent organisational and communication skills",
    ],
    skills: ["Leadership", "Quality management", "Organisation", "Communication", "Problem solving", "Time management"],
    isOpen: true,
  },
  {
    slug: "operations-coordinator",
    title: "Operations Coordinator",
    department: "Operations",
    employmentType: "Full-time",
    location: "Head Office / Remote",
    locationType: "Hybrid",
    summary: "Support the smooth coordination of day-to-day service operations across the business.",
    description:
      "The Operations Coordinator plays a key role in ensuring Alexis & Co's day-to-day operations run smoothly. You will be the connection between clients, field teams, and management — coordinating bookings, schedules, and communications.",
    responsibilities: [
      "Manage client bookings and scheduling",
      "Coordinate field team deployment and logistics",
      "Handle client communications and service enquiries",
      "Maintain operational records and reporting",
      "Support management with operational planning and improvement",
    ],
    qualifications: [
      "Experience in an operations, administration, or coordination role",
      "Strong organisational and communication skills",
      "Comfortable with scheduling systems and digital tools",
    ],
    skills: ["Organisation", "Communication", "Multi-tasking", "Problem solving", "Attention to detail", "Digital literacy"],
    isOpen: true,
  },
  {
    slug: "customer-service-representative",
    title: "Customer Service Representative",
    department: "Customer Experience",
    employmentType: "Full-time",
    location: "Head Office / Remote",
    locationType: "Hybrid",
    summary: "Deliver outstanding customer service as the first point of contact for Alexis & Co clients.",
    description:
      "The Customer Service Representative is the voice of Alexis & Co, handling client enquiries, bookings, and feedback across all communication channels. You will ensure every client interaction reflects our professional, caring brand values.",
    responsibilities: [
      "Handle inbound client enquiries by phone, email, and online channels",
      "Process booking requests and confirm service appointments",
      "Address client concerns professionally and promptly",
      "Maintain client records and communication logs",
      "Escalate complex matters to the appropriate team",
    ],
    qualifications: [
      "Previous customer service experience preferred",
      "Excellent verbal and written communication skills",
      "Patient, professional, and client-focused approach",
    ],
    skills: ["Communication", "Active listening", "Problem solving", "CRM literacy", "Professionalism", "Empathy"],
    isOpen: true,
  },
];

export function getJobBySlug(slug: string): Job | undefined {
  return jobs.find((j) => j.slug === slug);
}
