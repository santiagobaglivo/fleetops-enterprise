export type MaintenanceOrder = {
  id: string;
  vehicleId: string;
  vehicle: string;
  type: "Preventive" | "Corrective" | "Inspection" | "Emergency";
  status: "scheduled" | "in-progress" | "completed" | "pending-parts";
  workshop: string;
  technician: string;
  scheduledDate: string;
  estimatedCost: number;
  actualCost?: number;
  description: string;
  parts: { name: string; qty: number; cost: number }[];
  priority: "low" | "medium" | "high" | "critical";
};

export const maintenanceOrders: MaintenanceOrder[] = [
  {
    id: "MO-2847",
    vehicleId: "FL-2841",
    vehicle: "Toyota Hilux 2022",
    type: "Emergency",
    status: "in-progress",
    workshop: "Workshop A · Buenos Aires",
    technician: "Roberto Vega",
    scheduledDate: "2025-05-25",
    estimatedCost: 1240,
    description: "Brake system inspection and replacement following critical alert.",
    parts: [
      { name: "Brake Pads (Front)", qty: 2, cost: 180 },
      { name: "Brake Fluid DOT 4", qty: 1, cost: 45 },
      { name: "Brake Rotor", qty: 2, cost: 320 },
    ],
    priority: "critical",
  },
  {
    id: "MO-2846",
    vehicleId: "FL-7711",
    vehicle: "Ford Ranger 2023",
    type: "Preventive",
    status: "completed",
    workshop: "Workshop A · Buenos Aires",
    technician: "Carlos Mendez",
    scheduledDate: "2025-05-23",
    estimatedCost: 320,
    actualCost: 315,
    description: "Standard 10,000 km service.",
    parts: [
      { name: "Engine Oil 5W30", qty: 5, cost: 120 },
      { name: "Oil Filter", qty: 1, cost: 28 },
      { name: "Air Filter", qty: 1, cost: 45 },
    ],
    priority: "low",
  },
  {
    id: "MO-2845",
    vehicleId: "FL-1180",
    vehicle: "Chevrolet Onix 2021",
    type: "Corrective",
    status: "pending-parts",
    workshop: "Workshop B · Rosario",
    technician: "Miguel Torres",
    scheduledDate: "2025-05-26",
    estimatedCost: 680,
    description: "Tire replacement and suspension check.",
    parts: [
      { name: "Tire 195/65 R15", qty: 4, cost: 480 },
      { name: "Wheel Alignment", qty: 1, cost: 80 },
    ],
    priority: "medium",
  },
  {
    id: "MO-2844",
    vehicleId: "FL-3344",
    vehicle: "Volkswagen Vento 2022",
    type: "Inspection",
    status: "scheduled",
    workshop: "Workshop C · Córdoba",
    technician: "Patricia Ruiz",
    scheduledDate: "2025-05-28",
    estimatedCost: 180,
    description: "Annual technical inspection (VTV).",
    parts: [],
    priority: "medium",
  },
  {
    id: "MO-2843",
    vehicleId: "FL-0921",
    vehicle: "Honda Civic 2020",
    type: "Corrective",
    status: "scheduled",
    workshop: "Workshop A · Buenos Aires",
    technician: "Roberto Vega",
    scheduledDate: "2025-05-29",
    estimatedCost: 450,
    description: "Replace front shock absorbers.",
    parts: [
      { name: "Shock Absorber Front", qty: 2, cost: 320 },
    ],
    priority: "medium",
  },
  {
    id: "MO-2842",
    vehicleId: "FL-4488",
    vehicle: "Nissan Frontier 2023",
    type: "Preventive",
    status: "in-progress",
    workshop: "Workshop A · Buenos Aires",
    technician: "Carlos Mendez",
    scheduledDate: "2025-05-25",
    estimatedCost: 410,
    description: "20,000 km major service.",
    parts: [
      { name: "Engine Oil 10W40", qty: 6, cost: 145 },
      { name: "Transmission Fluid", qty: 4, cost: 110 },
      { name: "Spark Plugs", qty: 4, cost: 80 },
    ],
    priority: "medium",
  },
];

export const failureAnalytics = {
  totalFailures: 187,
  recurringIssues: 24,
  mostCommon: "Brake System",
  avgRepairCost: 487,
  avgDowntimeHours: 18.2,
};

export const failureByCategory = [
  { name: "Brake System", value: 47, color: "hsl(var(--destructive))" },
  { name: "Engine", value: 34, color: "hsl(var(--warning))" },
  { name: "Suspension", value: 28, color: "hsl(var(--info))" },
  { name: "Electrical", value: 24, color: "hsl(var(--primary))" },
  { name: "Tires", value: 31, color: "hsl(var(--success))" },
  { name: "Transmission", value: 18, color: "hsl(var(--muted-foreground))" },
];

export const failureByModel = [
  { name: "Toyota Hilux", failures: 18, fleet: 32 },
  { name: "Ford Ranger", failures: 22, fleet: 28 },
  { name: "Chevrolet Onix", failures: 31, fleet: 45 },
  { name: "VW Vento", failures: 14, fleet: 25 },
  { name: "Honda Civic", failures: 12, fleet: 22 },
  { name: "Nissan Frontier", failures: 19, fleet: 24 },
];

export const failureHeatmapData = [
  [10, 12, 8, 14, 18, 22, 9],
  [12, 8, 11, 15, 19, 14, 7],
  [9, 14, 18, 22, 16, 12, 11],
  [11, 16, 14, 12, 18, 22, 15],
  [14, 12, 9, 11, 14, 18, 12],
  [18, 22, 14, 12, 9, 11, 14],
];
