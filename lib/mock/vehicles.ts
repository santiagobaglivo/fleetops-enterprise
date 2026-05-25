export type VehicleStatus =
  | "active"
  | "rented"
  | "maintenance"
  | "out-of-service";

export type Vehicle = {
  id: string;
  plate: string;
  brand: string;
  model: string;
  year: number;
  type: "Sedan" | "SUV" | "Van" | "Pickup" | "Hatchback";
  status: VehicleStatus;
  driver: string | null;
  driverId?: string;
  mileage: number;
  fuelLevel: number;
  healthScore: number;
  location: string;
  lastService: string;
  nextService: string;
  contract: string;
  monthlyCost: number;
  insuranceStatus: "active" | "pending" | "expired";
  image: string;
};

const brands = [
  { brand: "Toyota", models: ["Corolla", "Hilux", "Camry", "RAV4"] },
  { brand: "Ford", models: ["Focus", "Ranger", "Explorer", "Transit"] },
  { brand: "Chevrolet", models: ["Onix", "Tracker", "S10", "Spin"] },
  { brand: "Volkswagen", models: ["Polo", "Vento", "Amarok", "Tiguan"] },
  { brand: "Honda", models: ["Civic", "CR-V", "HR-V", "Fit"] },
  { brand: "Nissan", models: ["Versa", "Sentra", "Frontier", "X-Trail"] },
  { brand: "Hyundai", models: ["HB20", "Creta", "Tucson", "Santa Fe"] },
  { brand: "Kia", models: ["Rio", "Sportage", "Seltos", "Sorento"] },
];

const types: Vehicle["type"][] = ["Sedan", "SUV", "Van", "Pickup", "Hatchback"];
const locations = [
  "Buenos Aires · Palermo",
  "Buenos Aires · Belgrano",
  "Buenos Aires · Caballito",
  "Buenos Aires · Recoleta",
  "Córdoba · Centro",
  "Rosario · Pichincha",
  "Mendoza · Godoy Cruz",
  "Mar del Plata · Centro",
  "Tucumán · San Miguel",
  "La Plata · Centro",
];
const statuses: VehicleStatus[] = [
  "active",
  "active",
  "active",
  "active",
  "rented",
  "rented",
  "rented",
  "maintenance",
  "out-of-service",
];

const driverNames = [
  "Marcus Chen",
  "Aisha Patel",
  "Diego Fernández",
  "Sophia Müller",
  "Liam O'Connor",
  "Yuki Tanaka",
  "Carla Mendes",
  "Ahmad Hassan",
  "Olivia Brown",
  "Mateo Silva",
  "Priya Sharma",
  "Hiroshi Yamamoto",
  "Camila Torres",
  "Lucas Rossi",
  "Emma Johansson",
  "Ravi Kapoor",
  "Sofia Pereira",
  "Andrés Castillo",
  "Maya Okonkwo",
  "Tomás Vargas",
];

function rand(n: number) {
  return Math.floor(Math.random() * n);
}

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const random = seeded(42);

export const vehicles: Vehicle[] = Array.from({ length: 48 }, (_, i) => {
  const b = brands[Math.floor(random() * brands.length)];
  const model = b.models[Math.floor(random() * b.models.length)];
  const type = types[Math.floor(random() * types.length)];
  const status = statuses[Math.floor(random() * statuses.length)];
  const driverIdx = Math.floor(random() * driverNames.length);
  const id = `FL-${String(2000 + i * 47).slice(0, 4)}`;
  return {
    id,
    plate: `${String.fromCharCode(65 + (i % 26))}${String.fromCharCode(65 + ((i + 7) % 26))}${String.fromCharCode(65 + ((i + 13) % 26))} ${String(100 + i * 9).slice(-3)}`,
    brand: b.brand,
    model,
    year: 2018 + Math.floor(random() * 7),
    type,
    status,
    driver: status === "out-of-service" || status === "maintenance" ? null : driverNames[driverIdx],
    driverId: status === "out-of-service" || status === "maintenance" ? undefined : `DR-${1000 + driverIdx}`,
    mileage: 20000 + Math.floor(random() * 180000),
    fuelLevel: Math.floor(random() * 100),
    healthScore: 50 + Math.floor(random() * 50),
    location: locations[Math.floor(random() * locations.length)],
    lastService: new Date(Date.now() - Math.floor(random() * 90) * 86400000).toISOString(),
    nextService: new Date(Date.now() + Math.floor(random() * 90) * 86400000).toISOString(),
    contract: `CTR-${2400 + i}`,
    monthlyCost: 800 + Math.floor(random() * 1200),
    insuranceStatus: random() > 0.9 ? "pending" : random() > 0.98 ? "expired" : "active",
    image: `https://images.unsplash.com/photo-${
      [
        "1494976388531-d1058494cdd8",
        "1503376780353-7e6692767b70",
        "1552519507-da3b142c6e3d",
        "1542362567-b07e54358753",
        "1494905998402-395d579af36f",
      ][i % 5]
    }?w=400&h=240&fit=crop`,
  };
});

export const vehicleStats = {
  total: 342,
  active: 213,
  rented: 178,
  maintenance: 28,
  outOfService: 6,
  available: 89,
  fuelEfficiency: 7.8,
  avgHealth: 87,
  utilizationRate: 84,
};

export const fleetTimeline = Array.from({ length: 30 }, (_, i) => ({
  name: `${i + 1}`,
  active: 200 + Math.floor(Math.sin(i / 3) * 20 + Math.random() * 15),
  rented: 150 + Math.floor(Math.cos(i / 4) * 25 + Math.random() * 20),
  maintenance: 20 + Math.floor(Math.random() * 15),
}));

export const fleetByType = [
  { name: "Sedan", value: 128, color: "hsl(var(--primary))" },
  { name: "SUV", value: 89, color: "hsl(var(--info))" },
  { name: "Van", value: 67, color: "hsl(var(--success))" },
  { name: "Pickup", value: 42, color: "hsl(var(--warning))" },
  { name: "Hatchback", value: 16, color: "hsl(var(--destructive))" },
];

export const fleetCostBreakdown = Array.from({ length: 12 }, (_, i) => ({
  name: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
  fuel: 45000 + Math.floor(Math.random() * 12000),
  maintenance: 28000 + Math.floor(Math.random() * 9000),
  insurance: 18000,
  other: 8000 + Math.floor(Math.random() * 4000),
}));
