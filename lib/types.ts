export type Project = {
  id: string;
  title: string;
  summary: string;
  category: "Content" | "Sponsorship" | "Operations" | "Other";
  year?: string;
  status: "Active" | "In development" | "Archived";
  tags: string[];
};

export type Service = {
  id: string;
  title: string;
  description: string;
  bullets: string[];
};

export type Subsidiary = {
  id: string;
  name: string;
  legalType: "LLC" | "Other";
  description: string;
  focusAreas: string[];
  status: "Operating" | "In formation" | "Paused";
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
};

