"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Search,
  Bell,
  Sun,
  Moon,
  Settings,
  HelpCircle,
  ChevronRight,
  Command,
  Plus,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  LogOut,
  User,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { flatNavigation } from "./nav-config";
import { CommandPalette } from "./command-palette";
import { cn } from "@/lib/utils";

const ROUTE_TITLES: Record<string, string> = {
  "": "Centro de control",
  fleet: "Gestión de flota",
  vehicles: "Vehículos",
  map: "Mapa en vivo",
  health: "Salud del vehículo",
  maintenance: "Mantenimiento",
  analytics: "Análisis de fallas",
  drivers: "Conductores",
  list: "Todos los conductores",
  finance: "Gestión financiera",
  incidents: "Incidencias",
  loyalty: "Fidelización",
  rewards: "Recompensas",
  engagement: "Engagement",
  promotions: "Promociones",
  training: "Capacitaciones",
  operations: "Operación",
  tickets: "Tickets",
  protocols: "Protocolos",
  escalation: "Escalamiento",
  collections: "Cobranzas",
  projections: "Proyecciones",
  commercial: "Comercial",
  communications: "Comunicaciones",
  onboarding: "Onboarding",
  admin: "Administración",
  users: "Usuarios y roles",
  reports: "Reportes",
  audit: "Auditoría",
};

function Breadcrumbs() {
  const pathname = usePathname();
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0)
    return (
      <span className="text-sm font-medium text-foreground">Centro de control</span>
    );

  return (
    <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
      <Link href="/" className="hover:text-foreground transition-colors">
        Inicio
      </Link>
      {parts.map((part, idx) => {
        const href = "/" + parts.slice(0, idx + 1).join("/");
        const last = idx === parts.length - 1;
        const title = ROUTE_TITLES[part] ?? part;
        return (
          <React.Fragment key={href}>
            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/50" />
            {last ? (
              <span className="font-medium text-foreground">{title}</span>
            ) : (
              <Link href={href} className="hover:text-foreground transition-colors">
                {title}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

function NotificationsPopover() {
  const items = [
    {
      title: "Alerta crítica vehículo FL-2841",
      time: "Hace 2 min",
      icon: AlertTriangle,
      color: "text-destructive",
      bg: "bg-destructive/10",
    },
    {
      title: "Conductor Marcus Chen alcanzó nivel Gold",
      time: "Hace 12 min",
      icon: TrendingUp,
      color: "text-success",
      bg: "bg-success/10",
    },
    {
      title: "Orden de mantenimiento #2847 completada",
      time: "Hace 1 h",
      icon: CheckCircle2,
      color: "text-info",
      bg: "bg-info/10",
    },
    {
      title: "47 conductores con pagos vencidos",
      time: "Hace 3 h",
      icon: AlertTriangle,
      color: "text-warning",
      bg: "bg-warning/10",
    },
  ];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label="Notificaciones"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[9px] font-bold text-white shadow-glow">
            4
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-96 p-0">
        <div className="flex items-center justify-between p-4 border-b">
          <div>
            <h4 className="text-sm font-semibold">Notificaciones</h4>
            <p className="text-xs text-muted-foreground">4 alertas sin leer</p>
          </div>
          <Button variant="ghost" size="sm" className="text-xs h-7">
            Marcar todas como leídas
          </Button>
        </div>
        <div className="max-h-80 overflow-auto scrollbar-thin">
          {items.map((n, i) => (
            <div
              key={i}
              className="flex items-start gap-3 p-4 border-b border-border/60 hover:bg-muted/40 cursor-pointer"
            >
              <div className={cn("flex h-9 w-9 items-center justify-center rounded-lg", n.bg)}>
                <n.icon className={cn("h-4 w-4", n.color)} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{n.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{n.time}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="p-2 border-t">
          <Button variant="ghost" className="w-full text-xs">
            Ver todas las notificaciones
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  if (!mounted) return <Button variant="ghost" size="icon" disabled />;
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label="Cambiar tema"
    >
      <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
    </Button>
  );
}

function UserMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-muted transition-colors">
          <Avatar className="h-8 w-8">
            <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Director" />
            <AvatarFallback>SP</AvatarFallback>
          </Avatar>
          <div className="hidden text-left lg:block">
            <p className="text-xs font-semibold leading-tight">Sofía Pereira</p>
            <p className="text-[10px] text-muted-foreground leading-tight">
              Directora de Operaciones
            </p>
          </div>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <div className="flex items-center gap-3 p-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Director" />
            <AvatarFallback>SP</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-semibold">Sofía Pereira</p>
            <p className="text-xs text-muted-foreground">sofia@fleetops.com</p>
          </div>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <User className="mr-2" />
          Perfil
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Building2 className="mr-2" />
          Organización
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings className="mr-2" />
          Configuración
        </DropdownMenuItem>
        <DropdownMenuItem>
          <HelpCircle className="mr-2" />
          Ayuda y soporte
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-destructive focus:text-destructive">
          <LogOut className="mr-2" />
          Cerrar sesión
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function Topbar() {
  const [paletteOpen, setPaletteOpen] = React.useState(false);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="flex h-full items-center gap-3 px-6">
        <div className="flex-1 min-w-0">
          <Breadcrumbs />
        </div>

        <button
          onClick={() => setPaletteOpen(true)}
          className="hidden md:flex h-9 w-72 items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 text-sm text-muted-foreground hover:bg-muted transition-colors"
        >
          <Search className="h-4 w-4" />
          <span className="flex-1 text-left">Buscar en toda la plataforma...</span>
          <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-background px-1.5 font-mono text-[10px] font-medium">
            <Command className="h-3 w-3" />K
          </kbd>
        </button>

        <Badge variant="success" className="hidden lg:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
          Todos los sistemas operativos
        </Badge>

        <div className="h-6 w-px bg-border hidden md:block" />

        <Button size="sm" variant="default" className="hidden md:flex">
          <Plus className="h-4 w-4" />
          Crear
        </Button>

        <NotificationsPopover />
        <ThemeToggle />
        <UserMenu />
      </div>
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} items={flatNavigation} />
    </header>
  );
}
