import type { Service } from "@/lib/types";

export const services: Service[] = [
  {
    id: "service-content-production",
    title: "Content Production",
    description:
      "End-to-end production for modern media—from concept to post to release packaging.",
    bullets: [
      "Pre-production planning and creative direction",
      "Production execution and capture workflow",
      "Post-production editing, sound, and finishing",
      "Release packaging and deliverables",
    ],
  },
  {
    id: "service-ops-delivery",
    title: "Delivery & Service Operations",
    description:
      "Operational execution for service and delivery businesses—built for reliability and margin discipline.",
    bullets: [
      "Scheduling, dispatch, and on-the-ground execution",
      "Standard operating procedures and training",
      "Quality control and customer experience standards",
      "Metrics, reporting, and continuous improvement",
    ],
  },
  {
    id: "service-consulting",
    title: "Consulting",
    description:
      "Practical strategy and implementation support across media, operations, and business systems.",
    bullets: [
      "Business model and positioning clarity",
      "Workflow audits and operating-system design",
      "Tooling and automation recommendations",
      "Execution roadmaps and accountability",
    ],
  },
  {
    id: "service-sponsorships",
    title: "Sponsorship Management",
    description:
      "Sponsorship packaging, partner coordination, and reporting for sponsor-ready media properties.",
    bullets: [
      "Package design and pricing strategy",
      "Partner pipeline and outreach support",
      "Contracting and delivery coordination",
      "Reporting cadence and renewal strategy",
    ],
  },
];

