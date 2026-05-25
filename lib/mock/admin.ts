export type SystemUser = {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Operations" | "Finance" | "Support" | "Viewer";
  status: "active" | "inactive" | "pending";
  department: string;
  lastActive: string;
  avatar: string;
  twoFactorEnabled: boolean;
};

export const systemUsers: SystemUser[] = [
  {
    id: "USR-001",
    name: "Sofia Pereira",
    email: "sofia@fleetops.com",
    role: "Admin",
    status: "active",
    department: "Executive",
    lastActive: "2025-05-25T09:14:00",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Director",
    twoFactorEnabled: true,
  },
  {
    id: "USR-002",
    name: "James Wilson",
    email: "james@fleetops.com",
    role: "Operations",
    status: "active",
    department: "Operations",
    lastActive: "2025-05-25T08:42:00",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
    twoFactorEnabled: true,
  },
  {
    id: "USR-003",
    name: "Maria Rodriguez",
    email: "maria@fleetops.com",
    role: "Finance",
    status: "active",
    department: "Finance",
    lastActive: "2025-05-25T07:58:00",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria",
    twoFactorEnabled: true,
  },
  {
    id: "USR-004",
    name: "Alex Kim",
    email: "alex@fleetops.com",
    role: "Support",
    status: "active",
    department: "Customer Success",
    lastActive: "2025-05-25T09:01:00",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    twoFactorEnabled: false,
  },
  {
    id: "USR-005",
    name: "Priya Singh",
    email: "priya@fleetops.com",
    role: "Operations",
    status: "active",
    department: "Operations",
    lastActive: "2025-05-25T08:14:00",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
    twoFactorEnabled: true,
  },
  {
    id: "USR-006",
    name: "Carlos Mendez",
    email: "carlos@fleetops.com",
    role: "Operations",
    status: "active",
    department: "Maintenance",
    lastActive: "2025-05-24T18:42:00",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos",
    twoFactorEnabled: false,
  },
  {
    id: "USR-007",
    name: "Linda Park",
    email: "linda@fleetops.com",
    role: "Viewer",
    status: "active",
    department: "Compliance",
    lastActive: "2025-05-24T16:18:00",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Linda",
    twoFactorEnabled: true,
  },
  {
    id: "USR-008",
    name: "Tomás García",
    email: "tomas@fleetops.com",
    role: "Finance",
    status: "pending",
    department: "Finance",
    lastActive: "2025-05-20T09:00:00",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Tomas",
    twoFactorEnabled: false,
  },
];

export type AuditEvent = {
  id: string;
  user: string;
  userAvatar: string;
  action: string;
  resource: string;
  timestamp: string;
  ip: string;
  severity: "info" | "warning" | "critical";
};

export const auditLog: AuditEvent[] = [
  {
    id: "AUD-9821",
    user: "Sofia Pereira",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Director",
    action: "Updated permissions",
    resource: "Role · Operations",
    timestamp: "2025-05-25T09:14:22",
    ip: "192.168.1.45",
    severity: "warning",
  },
  {
    id: "AUD-9820",
    user: "James Wilson",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
    action: "Created vehicle record",
    resource: "Vehicle · FL-3001",
    timestamp: "2025-05-25T09:02:11",
    ip: "192.168.1.32",
    severity: "info",
  },
  {
    id: "AUD-9819",
    user: "Maria Rodriguez",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria",
    action: "Approved payment",
    resource: "Payment · PAY-7824",
    timestamp: "2025-05-25T08:48:30",
    ip: "192.168.1.18",
    severity: "info",
  },
  {
    id: "AUD-9818",
    user: "System",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=System",
    action: "Auto-escalated critical ticket",
    resource: "Ticket · TCK-4821",
    timestamp: "2025-05-25T08:30:00",
    ip: "system",
    severity: "critical",
  },
  {
    id: "AUD-9817",
    user: "Alex Kim",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    action: "Sent communication",
    resource: "Campaign · Summer Bonus",
    timestamp: "2025-05-25T08:15:42",
    ip: "192.168.1.28",
    severity: "info",
  },
  {
    id: "AUD-9816",
    user: "Sofia Pereira",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Director",
    action: "Exported financial report",
    resource: "Report · Q2-2025-Finance",
    timestamp: "2025-05-25T07:42:18",
    ip: "192.168.1.45",
    severity: "warning",
  },
  {
    id: "AUD-9815",
    user: "Carlos Mendez",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos",
    action: "Closed maintenance order",
    resource: "Order · MO-2846",
    timestamp: "2025-05-24T18:30:00",
    ip: "192.168.1.51",
    severity: "info",
  },
  {
    id: "AUD-9814",
    user: "Priya Singh",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
    action: "Suspended driver account",
    resource: "Driver · DR-1023",
    timestamp: "2025-05-24T16:12:00",
    ip: "192.168.1.33",
    severity: "critical",
  },
];

export const roles = [
  {
    name: "Admin",
    users: 3,
    description: "Full system access including user management and billing.",
    permissions: 47,
  },
  {
    name: "Operations",
    users: 12,
    description: "Manage fleet, drivers, and operational workflows.",
    permissions: 28,
  },
  {
    name: "Finance",
    users: 6,
    description: "Access to financial dashboards, payments, and reports.",
    permissions: 18,
  },
  {
    name: "Support",
    users: 8,
    description: "Handle tickets, driver communication, and incidents.",
    permissions: 14,
  },
  {
    name: "Viewer",
    users: 9,
    description: "Read-only access to dashboards and reports.",
    permissions: 8,
  },
];

export const executiveKpis = {
  revenue: { value: 14820000, change: 12.4 },
  drivers: { value: 1284, change: 8.7 },
  vehicles: { value: 342, change: 2.1 },
  utilization: { value: 84.2, change: 3.6 },
  satisfaction: { value: 92.1, change: 1.8 },
  costs: { value: 6840000, change: -4.2 },
};
