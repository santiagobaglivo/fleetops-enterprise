export const financeKpis = {
  monthlyRevenue: 1284000,
  receivable: 187000,
  overdueAmount: 47000,
  collectionRate: 94.2,
  delinquencyRate: 3.7,
  netProfit: 412000,
  operationalCost: 568000,
  grossMargin: 32.1,
};

export const revenueVsCost = Array.from({ length: 12 }, (_, i) => ({
  name: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
  revenue: 980 + Math.floor(Math.sin(i / 2) * 80 + Math.random() * 120),
  cost: 580 + Math.floor(Math.cos(i / 3) * 50 + Math.random() * 90),
  profit: 0,
})).map((d) => ({ ...d, profit: d.revenue - d.cost }));

export const collectionStatus = [
  { name: "Paid", value: 1184, color: "hsl(var(--success))" },
  { name: "Pending", value: 87, color: "hsl(var(--warning))" },
  { name: "Late", value: 34, color: "hsl(var(--info))" },
  { name: "Overdue", value: 47, color: "hsl(var(--destructive))" },
];

export const projections = Array.from({ length: 12 }, (_, i) => {
  const actual = i < 6;
  return {
    name: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
    actual: actual ? 980 + Math.floor(Math.sin(i / 2) * 80 + Math.random() * 90) : 0,
    forecast: 1020 + Math.floor(Math.sin(i / 2) * 60 + Math.random() * 80),
  };
});

export type Payment = {
  id: string;
  driver: string;
  driverId: string;
  amount: number;
  dueDate: string;
  status: "paid" | "pending" | "overdue" | "late";
  type: string;
  daysOverdue?: number;
};

export const payments: Payment[] = [
  { id: "PAY-7821", driver: "Marcus Chen", driverId: "DR-1000", amount: 1240, dueDate: "2025-05-20", status: "overdue", type: "Vehicle Rental", daysOverdue: 5 },
  { id: "PAY-7822", driver: "Aisha Patel", driverId: "DR-1001", amount: 980, dueDate: "2025-05-22", status: "overdue", type: "Insurance Fee", daysOverdue: 3 },
  { id: "PAY-7823", driver: "Diego Fernández", driverId: "DR-1002", amount: 1180, dueDate: "2025-05-25", status: "pending", type: "Vehicle Rental" },
  { id: "PAY-7824", driver: "Sophia Müller", driverId: "DR-1003", amount: 1240, dueDate: "2025-05-15", status: "paid", type: "Vehicle Rental" },
  { id: "PAY-7825", driver: "Liam O'Connor", driverId: "DR-1004", amount: 780, dueDate: "2025-05-26", status: "pending", type: "Maintenance Share" },
  { id: "PAY-7826", driver: "Yuki Tanaka", driverId: "DR-1005", amount: 1450, dueDate: "2025-05-18", status: "overdue", type: "Vehicle Rental", daysOverdue: 7 },
  { id: "PAY-7827", driver: "Carla Mendes", driverId: "DR-1006", amount: 980, dueDate: "2025-05-12", status: "paid", type: "Insurance Fee" },
  { id: "PAY-7828", driver: "Ahmad Hassan", driverId: "DR-1007", amount: 1240, dueDate: "2025-05-28", status: "pending", type: "Vehicle Rental" },
  { id: "PAY-7829", driver: "Olivia Brown", driverId: "DR-1008", amount: 1180, dueDate: "2025-05-21", status: "late", type: "Vehicle Rental" },
  { id: "PAY-7830", driver: "Mateo Silva", driverId: "DR-1009", amount: 1240, dueDate: "2025-05-15", status: "paid", type: "Vehicle Rental" },
];
