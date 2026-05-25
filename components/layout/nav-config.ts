import {
  LayoutDashboard,
  Truck,
  MapPin,
  HeartPulse,
  Wrench,
  AlertTriangle,
  Users,
  UserCircle,
  Wallet,
  ShieldAlert,
  Award,
  MessageCircle,
  Gift,
  GraduationCap,
  Ticket,
  ListChecks,
  Workflow,
  Activity,
  LineChart,
  Receipt,
  TrendingUp,
  Megaphone,
  Tag,
  UserPlus,
  Crown,
  ShieldCheck,
  FileBarChart,
  History,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  badgeVariant?: "default" | "success" | "warning" | "destructive" | "info";
};

export type NavSection = {
  title: string;
  items: NavItem[];
};

export const navigation: NavSection[] = [
  {
    title: "Inicio",
    items: [
      { title: "Centro de control", href: "/", icon: LayoutDashboard },
    ],
  },
  {
    title: "Gestión de flota",
    items: [
      { title: "Dashboard de flota", href: "/fleet", icon: Truck },
      { title: "Vehículos", href: "/fleet/vehicles", icon: Truck, badge: "342" },
      { title: "Mapa en vivo", href: "/fleet/map", icon: MapPin },
      { title: "Salud del vehículo", href: "/fleet/health", icon: HeartPulse, badge: "12", badgeVariant: "warning" },
      { title: "Mantenimiento", href: "/fleet/maintenance", icon: Wrench },
      { title: "Análisis de fallas", href: "/fleet/analytics", icon: AlertTriangle },
    ],
  },
  {
    title: "Conductores",
    items: [
      { title: "Dashboard de conductores", href: "/drivers", icon: Users },
      { title: "Todos los conductores", href: "/drivers/list", icon: UserCircle, badge: "1.284" },
      { title: "Gestión financiera", href: "/drivers/finance", icon: Wallet, badge: "47", badgeVariant: "destructive" },
      { title: "Incidencias", href: "/drivers/incidents", icon: ShieldAlert, badge: "8", badgeVariant: "warning" },
    ],
  },
  {
    title: "Fidelización",
    items: [
      { title: "Recompensas", href: "/loyalty/rewards", icon: Award },
      { title: "Engagement", href: "/loyalty/engagement", icon: MessageCircle },
      { title: "Promociones", href: "/loyalty/promotions", icon: Gift },
      { title: "Capacitaciones", href: "/loyalty/training", icon: GraduationCap },
    ],
  },
  {
    title: "Operación",
    items: [
      { title: "Centro operativo", href: "/operations", icon: Activity },
      { title: "Tickets", href: "/operations/tickets", icon: Ticket, badge: "23" },
      { title: "Protocolos", href: "/operations/protocols", icon: ListChecks },
      { title: "Escalamiento", href: "/operations/escalation", icon: Workflow },
    ],
  },
  {
    title: "Finanzas",
    items: [
      { title: "Dashboard financiero", href: "/finance", icon: LineChart },
      { title: "Cobranzas", href: "/finance/collections", icon: Receipt },
      { title: "Proyecciones", href: "/finance/projections", icon: TrendingUp },
    ],
  },
  {
    title: "Comercial",
    items: [
      { title: "Comunicaciones", href: "/commercial/communications", icon: Megaphone },
      { title: "Campañas", href: "/commercial/promotions", icon: Tag },
      { title: "Onboarding", href: "/commercial/onboarding", icon: UserPlus },
    ],
  },
  {
    title: "Administración",
    items: [
      { title: "Ejecutivo", href: "/admin", icon: Crown },
      { title: "Usuarios y roles", href: "/admin/users", icon: ShieldCheck },
      { title: "Reportes", href: "/admin/reports", icon: FileBarChart },
      { title: "Registro de auditoría", href: "/admin/audit", icon: History },
    ],
  },
];

export const flatNavigation: NavItem[] = navigation.flatMap((s) => s.items);
