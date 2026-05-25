export type TicketPriority = "low" | "medium" | "high" | "critical";
export type TicketStatus = "open" | "in-progress" | "resolved" | "escalated" | "closed";

export type Ticket = {
  id: string;
  title: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  category: string;
  assignee: string;
  reporter: string;
  vehicleId?: string;
  driverId?: string;
  createdAt: string;
  updatedAt: string;
  sla: number;
};

export const tickets: Ticket[] = [
  {
    id: "TCK-4821",
    title: "Brake failure reported on FL-2841",
    description: "Driver reports unusual noise from front brakes during operation.",
    priority: "critical",
    status: "escalated",
    category: "Vehicle Safety",
    assignee: "Operations Team",
    reporter: "Marcus Chen",
    vehicleId: "FL-2841",
    driverId: "DR-1000",
    createdAt: "2025-05-25T08:14:00",
    updatedAt: "2025-05-25T09:22:00",
    sla: 2,
  },
  {
    id: "TCK-4820",
    title: "GPS tracking offline · FL-1209",
    description: "Vehicle GPS has not pinged in over 4 hours.",
    priority: "high",
    status: "in-progress",
    category: "Telematics",
    assignee: "Tech Support",
    reporter: "System",
    vehicleId: "FL-1209",
    createdAt: "2025-05-25T05:45:00",
    updatedAt: "2025-05-25T08:00:00",
    sla: 6,
  },
  {
    id: "TCK-4819",
    title: "Payment dispute · DR-1003",
    description: "Driver claims billing discrepancy for last week.",
    priority: "medium",
    status: "open",
    category: "Finance",
    assignee: "Finance Team",
    reporter: "Sophia Müller",
    driverId: "DR-1003",
    createdAt: "2025-05-24T18:30:00",
    updatedAt: "2025-05-24T18:30:00",
    sla: 24,
  },
  {
    id: "TCK-4818",
    title: "Insurance document expiring next week",
    description: "Vehicle insurance expires on 2025-06-02.",
    priority: "medium",
    status: "open",
    category: "Compliance",
    assignee: "Admin",
    reporter: "System",
    vehicleId: "FL-3344",
    createdAt: "2025-05-24T12:00:00",
    updatedAt: "2025-05-24T12:00:00",
    sla: 48,
  },
  {
    id: "TCK-4817",
    title: "Routine oil change completed",
    description: "Scheduled maintenance completed for FL-7711.",
    priority: "low",
    status: "resolved",
    category: "Maintenance",
    assignee: "Workshop A",
    reporter: "System",
    vehicleId: "FL-7711",
    createdAt: "2025-05-23T10:00:00",
    updatedAt: "2025-05-24T15:30:00",
    sla: 24,
  },
  {
    id: "TCK-4816",
    title: "Driver behavior alert · Hard braking",
    description: "Multiple hard braking events detected in last 24h.",
    priority: "high",
    status: "in-progress",
    category: "Driver Behavior",
    assignee: "Operations Team",
    reporter: "System",
    driverId: "DR-1015",
    vehicleId: "FL-0921",
    createdAt: "2025-05-23T08:14:00",
    updatedAt: "2025-05-24T10:00:00",
    sla: 24,
  },
  {
    id: "TCK-4815",
    title: "Tire replacement requested",
    description: "Driver reports excessive wear on rear tires.",
    priority: "medium",
    status: "in-progress",
    category: "Maintenance",
    assignee: "Workshop B",
    reporter: "Aisha Patel",
    vehicleId: "FL-1180",
    driverId: "DR-1001",
    createdAt: "2025-05-22T16:00:00",
    updatedAt: "2025-05-23T11:00:00",
    sla: 48,
  },
];

export const operationsStats = {
  openTickets: 23,
  criticalAlerts: 4,
  avgResolutionHours: 8.4,
  slaCompliance: 96.2,
  resolvedToday: 18,
  escalations: 3,
};

export const ticketsByCategory = [
  { name: "Maintenance", value: 42, color: "hsl(var(--primary))" },
  { name: "Safety", value: 18, color: "hsl(var(--destructive))" },
  { name: "Telematics", value: 24, color: "hsl(var(--info))" },
  { name: "Finance", value: 31, color: "hsl(var(--warning))" },
  { name: "Compliance", value: 15, color: "hsl(var(--success))" },
];

export const ticketsTrend = Array.from({ length: 14 }, (_, i) => ({
  name: `D${i + 1}`,
  opened: 12 + Math.floor(Math.random() * 18),
  resolved: 10 + Math.floor(Math.random() * 16),
}));

export type Protocol = {
  id: string;
  name: string;
  description: string;
  steps: number;
  active: boolean;
  category: string;
  triggers: number;
  lastRun: string;
};

export const protocols: Protocol[] = [
  {
    id: "PRT-001",
    name: "Vehicle Pre-Inspection",
    description: "Daily checklist for drivers before starting operations.",
    steps: 12,
    active: true,
    category: "Safety",
    triggers: 218,
    lastRun: "2025-05-25T07:00:00",
  },
  {
    id: "PRT-002",
    name: "Critical Alert Escalation",
    description: "Auto-escalate critical alerts to operations team within 15min.",
    steps: 6,
    active: true,
    category: "Operations",
    triggers: 47,
    lastRun: "2025-05-25T08:14:00",
  },
  {
    id: "PRT-003",
    name: "Driver Onboarding",
    description: "End-to-end driver enrollment with KYC and document validation.",
    steps: 18,
    active: true,
    category: "Onboarding",
    triggers: 67,
    lastRun: "2025-05-24T16:30:00",
  },
  {
    id: "PRT-004",
    name: "Monthly Maintenance Cycle",
    description: "Auto-schedule preventive maintenance based on mileage.",
    steps: 9,
    active: true,
    category: "Maintenance",
    triggers: 89,
    lastRun: "2025-05-24T09:00:00",
  },
  {
    id: "PRT-005",
    name: "Payment Reminder Workflow",
    description: "Multi-channel reminders 7, 3, and 1 day before due date.",
    steps: 7,
    active: true,
    category: "Finance",
    triggers: 342,
    lastRun: "2025-05-25T06:00:00",
  },
  {
    id: "PRT-006",
    name: "Accident Response Protocol",
    description: "Coordinated workflow for accident reporting and insurance.",
    steps: 14,
    active: true,
    category: "Safety",
    triggers: 8,
    lastRun: "2025-05-20T14:22:00",
  },
];
