import type { Subsidiary } from "@/lib/types";

export const subsidiaries: Subsidiary[] = [
  {
    id: "subsidiary-001",
    name: "Media Production LLC",
    legalType: "LLC",
    description:
      "An operating entity focused on production, post, and content packaging. Designed for reliable delivery and clean partner coordination.",
    focusAreas: ["Content", "Sponsorships"],
    status: "Operating",
  },
  {
    id: "subsidiary-002",
    name: "Service & Delivery Operations LLC",
    legalType: "LLC",
    description:
      "An operating entity for service and delivery businesses, built on standard workflows, training, and quality control.",
    focusAreas: ["Operations", "Service Delivery"],
    status: "Operating",
  },
  {
    id: "subsidiary-003",
    name: "Advisory & Systems LLC",
    legalType: "LLC",
    description:
      "An internal capability for strategy, process design, and operating-system implementation across the portfolio.",
    focusAreas: ["Consulting", "Systems"],
    status: "Operating",
  },
];

