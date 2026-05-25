export type DriverStatus = "active" | "suspended" | "inactive" | "onboarding";
export type DriverTier = "Bronze" | "Silver" | "Gold" | "Platinum";

export type Driver = {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  status: DriverStatus;
  tier: DriverTier;
  rating: number;
  score: number;
  vehicleId?: string;
  vehiclePlate?: string;
  joinedAt: string;
  totalTrips: number;
  monthlyEarnings: number;
  balance: number;
  overdue: number;
  city: string;
  documentsValid: boolean;
  loyaltyPoints: number;
  trainingProgress: number;
  incidentsOpen: number;
};

const names = [
  "Marcus Chen", "Aisha Patel", "Diego Fernández", "Sophia Müller",
  "Liam O'Connor", "Yuki Tanaka", "Carla Mendes", "Ahmad Hassan",
  "Olivia Brown", "Mateo Silva", "Priya Sharma", "Hiroshi Yamamoto",
  "Camila Torres", "Lucas Rossi", "Emma Johansson", "Ravi Kapoor",
  "Andrés Castillo", "Maya Okonkwo", "Tomás Vargas", "Isabella Costa",
  "Felipe Aguirre", "Nadia Al-Sayed", "Bruno Marini", "Aoife Walsh",
  "Kenji Sato", "Valeria Ortiz", "Henrik Olsen", "Zara Khan",
  "Thiago Almeida", "Anya Volkov", "Niko Petrov", "Lucia Romano",
];

const cities = [
  "Buenos Aires", "Córdoba", "Rosario", "Mendoza", "Mar del Plata",
  "La Plata", "Tucumán", "Salta", "Santa Fe", "Bahía Blanca",
];

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const random = seeded(101);

const tiers: DriverTier[] = ["Bronze", "Silver", "Gold", "Platinum"];
const statuses: DriverStatus[] = [
  "active", "active", "active", "active", "active",
  "active", "active", "suspended", "inactive", "onboarding",
];

export const drivers: Driver[] = Array.from({ length: 36 }, (_, i) => {
  const name = names[i % names.length];
  const status = statuses[Math.floor(random() * statuses.length)];
  const balance = Math.floor(random() * 4000) - 800;
  return {
    id: `DR-${1000 + i}`,
    name,
    email: `${name.toLowerCase().replace(/[^a-z]/g, ".")}@fleetops.io`,
    phone: `+54 9 11 ${4000 + Math.floor(random() * 5000)}-${1000 + Math.floor(random() * 9000)}`,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name.replace(" ", "")}`,
    status,
    tier: tiers[Math.min(3, Math.floor(random() * 5))],
    rating: 3.5 + random() * 1.5,
    score: 60 + Math.floor(random() * 40),
    vehicleId: status === "active" ? `FL-${2000 + i * 47}`.slice(0, 7) : undefined,
    vehiclePlate: status === "active" ? `ABC ${100 + i * 9}`.slice(0, 7) : undefined,
    joinedAt: new Date(Date.now() - Math.floor(random() * 1200) * 86400000).toISOString(),
    totalTrips: 50 + Math.floor(random() * 5000),
    monthlyEarnings: 1200 + Math.floor(random() * 3500),
    balance,
    overdue: balance < 0 ? Math.abs(balance) : 0,
    city: cities[Math.floor(random() * cities.length)],
    documentsValid: random() > 0.15,
    loyaltyPoints: Math.floor(random() * 8500),
    trainingProgress: Math.floor(random() * 100),
    incidentsOpen: Math.floor(random() * 3),
  };
});

export const driverStats = {
  total: 1284,
  active: 1098,
  suspended: 23,
  overdue: 47,
  newThisMonth: 67,
  avgScore: 84,
  avgRating: 4.6,
  totalPayouts: 3420000,
};

export const driversByTier = [
  { name: "Platinum", value: 78, color: "hsl(var(--primary))" },
  { name: "Gold", value: 287, color: "hsl(var(--warning))" },
  { name: "Silver", value: 521, color: "hsl(var(--info))" },
  { name: "Bronze", value: 398, color: "hsl(var(--muted-foreground))" },
];

export const driverScoreTrend = Array.from({ length: 12 }, (_, i) => ({
  name: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
  score: 78 + Math.floor(Math.sin(i / 3) * 5 + Math.random() * 6),
  satisfaction: 80 + Math.floor(Math.cos(i / 4) * 4 + Math.random() * 5),
}));
