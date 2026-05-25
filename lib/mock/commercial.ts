export type Campaign = {
  id: string;
  name: string;
  channel: "Email" | "SMS" | "Push" | "WhatsApp" | "Multi";
  status: "active" | "scheduled" | "completed" | "draft";
  audience: number;
  reach: number;
  openRate: number;
  clickRate: number;
  startDate: string;
  endDate?: string;
};

export const campaigns: Campaign[] = [
  {
    id: "CMP-1024",
    name: "Q2 Driver Excellence Awards",
    channel: "Multi",
    status: "active",
    audience: 1284,
    reach: 1187,
    openRate: 78.4,
    clickRate: 42.1,
    startDate: "2025-05-20",
    endDate: "2025-06-15",
  },
  {
    id: "CMP-1023",
    name: "Maintenance Reminder · May",
    channel: "Push",
    status: "active",
    audience: 342,
    reach: 318,
    openRate: 89.2,
    clickRate: 54.7,
    startDate: "2025-05-15",
  },
  {
    id: "CMP-1022",
    name: "Insurance Renewal Notice",
    channel: "Email",
    status: "active",
    audience: 187,
    reach: 174,
    openRate: 64.1,
    clickRate: 28.5,
    startDate: "2025-05-10",
  },
  {
    id: "CMP-1021",
    name: "New Vehicles Available",
    channel: "WhatsApp",
    status: "completed",
    audience: 542,
    reach: 489,
    openRate: 92.4,
    clickRate: 68.9,
    startDate: "2025-04-28",
    endDate: "2025-05-15",
  },
  {
    id: "CMP-1020",
    name: "Summer Bonus Campaign",
    channel: "Multi",
    status: "scheduled",
    audience: 800,
    reach: 0,
    openRate: 0,
    clickRate: 0,
    startDate: "2025-06-01",
    endDate: "2025-07-31",
  },
  {
    id: "CMP-1019",
    name: "Winter Safety Training",
    channel: "Email",
    status: "draft",
    audience: 0,
    reach: 0,
    openRate: 0,
    clickRate: 0,
    startDate: "2025-06-15",
  },
];

export const onboardingSteps = [
  {
    id: 1,
    name: "Personal Information",
    description: "Basic data and contact details",
    status: "complete",
  },
  {
    id: 2,
    name: "Document Upload",
    description: "ID, driver license, vehicle papers",
    status: "complete",
  },
  {
    id: 3,
    name: "KYC Verification",
    description: "Identity verification process",
    status: "active",
  },
  {
    id: 4,
    name: "Vehicle Assignment",
    description: "Match driver with available vehicle",
    status: "pending",
  },
  {
    id: 5,
    name: "Contract Signing",
    description: "Digital signature on rental agreement",
    status: "pending",
  },
  {
    id: 6,
    name: "Training Session",
    description: "Mandatory onboarding training",
    status: "pending",
  },
];

export const onboardingPipeline = [
  { stage: "Personal Info", count: 18 },
  { stage: "Document Upload", count: 14 },
  { stage: "KYC", count: 11 },
  { stage: "Vehicle Assignment", count: 8 },
  { stage: "Contract", count: 6 },
  { stage: "Training", count: 4 },
];
