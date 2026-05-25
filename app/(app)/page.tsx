"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Truck,
  Users,
  Wallet,
  Activity,
  AlertTriangle,
  TrendingUp,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Clock,
  Wrench,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AreaChart } from "@/components/charts/area-chart";
import { DonutChart } from "@/components/charts/donut-chart";
import { FleetMap } from "@/components/shared/fleet-map";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { fleetTimeline, fleetByType } from "@/lib/mock/vehicles";
import { drivers } from "@/lib/mock/drivers";
import { Sparkline } from "@/components/charts/sparkline";

const insights = [
  {
    title: "Eficiencia de combustible bajó 4,2%",
    description: "Vehículos del noroeste consumen más que el baseline",
    impact: "$8,4k/mes",
    icon: TrendingUp,
    color: "text-warning",
    bg: "bg-warning/10",
  },
  {
    title: "12 vehículos necesitan servicio preventivo",
    description: "Programar antes del 30 de mayo para evitar downtime",
    impact: "Reducción de riesgo",
    icon: Wrench,
    color: "text-info",
    bg: "bg-info/10",
  },
  {
    title: "47 conductores con pagos vencidos",
    description: "Se recomienda workflow automático de recordatorios",
    impact: "$47k recuperables",
    icon: Wallet,
    color: "text-destructive",
    bg: "bg-destructive/10",
  },
];

const quickActions = [
  { label: "Agregar vehículo", href: "/fleet/vehicles", icon: Truck },
  { label: "Onboarding conductor", href: "/commercial/onboarding", icon: Users },
  { label: "Crear ticket", href: "/operations/tickets", icon: Activity },
  { label: "Programar mantenimiento", href: "/fleet/maintenance", icon: Wrench },
  { label: "Enviar campaña", href: "/commercial/communications", icon: Sparkles },
  { label: "Ver reportes", href: "/admin/reports", icon: TrendingUp },
];

const recentActivity = [
  {
    user: "James Wilson",
    action: "registró un nuevo vehículo",
    target: "FL-3001 · Toyota Corolla",
    time: "Hace 2 min",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
  },
  {
    user: "Sistema",
    action: "escaló ticket crítico",
    target: "TCK-4821 · Falla de frenos",
    time: "Hace 12 min",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=System",
  },
  {
    user: "María Rodríguez",
    action: "aprobó lote de pagos",
    target: "$47.820 · 42 conductores",
    time: "Hace 1 h",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria",
  },
  {
    user: "Carlos Méndez",
    action: "completó mantenimiento",
    target: "MO-2846 · Ford Ranger",
    time: "Hace 2 h",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos",
  },
  {
    user: "Alex Kim",
    action: "lanzó campaña",
    target: "Bono de Verano · 487 conductores",
    time: "Hace 4 h",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
  },
];

export default function CommandCenterPage() {
  const topDrivers = [...drivers]
    .filter((d) => d.status === "active")
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  return (
    <div className="p-6 space-y-6 bg-gradient-mesh">
      <PageHeader
        title="Centro de control"
        description="Inteligencia operacional en tiempo real sobre tu flota, conductores y finanzas."
        badges={
          <Badge variant="success" className="gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
            En vivo
          </Badge>
        }
        actions={
          <>
            <Button variant="outline" size="sm">
              <Clock className="h-4 w-4" />
              Últimos 30 días
            </Button>
            <Button variant="premium" size="sm">
              <Sparkles className="h-4 w-4" />
              Insights IA
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Vehículos activos"
          value="342"
          subtext="de 342 totales en flota"
          trend={{ value: 2.4 }}
          icon={Truck}
          tone="primary"
          delay={0}
          sparkline={<Sparkline data={[80, 82, 78, 84, 86, 85, 88]} color="hsl(var(--primary))" />}
        />
        <StatCard
          label="Conductores activos"
          value="1.284"
          subtext="98 nuevos este mes"
          trend={{ value: 8.7 }}
          icon={Users}
          tone="info"
          delay={0.05}
          sparkline={<Sparkline data={[60, 65, 68, 72, 78, 84, 92]} color="hsl(var(--info))" />}
        />
        <StatCard
          label="Ingresos del mes"
          value="$1,28M"
          subtext="vs $1,14M mes anterior"
          trend={{ value: 12.4 }}
          icon={Wallet}
          tone="success"
          delay={0.1}
          sparkline={<Sparkline data={[40, 48, 56, 52, 64, 72, 80]} color="hsl(var(--success))" />}
        />
        <StatCard
          label="Alertas críticas"
          value="4"
          subtext="2 requieren acción inmediata"
          trend={{ value: -25, positive: true }}
          icon={AlertTriangle}
          tone="destructive"
          delay={0.15}
          sparkline={<Sparkline data={[12, 10, 8, 9, 6, 5, 4]} color="hsl(var(--destructive))" />}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Operación general de flota</CardTitle>
              <CardDescription>Últimos 30 días · activos vs alquilados vs mantenimiento</CardDescription>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-primary" /> Activos
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-info" /> Alquilados
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-warning" /> Mantenimiento
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <AreaChart
              data={fleetTimeline}
              series={[
                { key: "active", color: "hsl(var(--primary))", name: "Activos" },
                { key: "rented", color: "hsl(var(--info))", name: "Alquilados" },
                { key: "maintenance", color: "hsl(var(--warning))", name: "Mantenimiento" },
              ]}
              height={290}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Composición de flota</CardTitle>
            <CardDescription>Por tipo de vehículo</CardDescription>
          </CardHeader>
          <CardContent>
            <DonutChart
              data={fleetByType}
              centerValue="342"
              centerLabel="Vehículos"
              height={220}
            />
            <div className="mt-4 space-y-2">
              {fleetByType.map((f) => (
                <div key={f.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ background: f.color }} />
                    <span>{f.name}</span>
                  </div>
                  <span className="font-medium text-muted-foreground">{f.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Mapa de flota en vivo</CardTitle>
              <CardDescription>Posiciones de vehículos en tiempo real</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/fleet/map">
                Abrir mapa completo <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <FleetMap height={380} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              Insights con IA
            </CardTitle>
            <CardDescription>Recomendaciones accionables</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {insights.map((i, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.08 }}
                className="group flex items-start gap-3 rounded-lg border border-border/70 p-3 hover:border-border hover:shadow-soft transition-all cursor-pointer"
              >
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${i.bg}`}>
                  <i.icon className={`h-4 w-4 ${i.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{i.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{i.description}</p>
                  <Badge variant="muted" className="mt-2 text-[10px]">
                    Impacto: {i.impact}
                  </Badge>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Acciones rápidas</CardTitle>
            <CardDescription>Workflows más utilizados</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2">
              {quickActions.map((a) => (
                <Button
                  key={a.label}
                  variant="outline"
                  className="h-auto flex-col py-4 hover:bg-primary/5 hover:border-primary/30"
                  asChild
                >
                  <Link href={a.href}>
                    <a.icon className="h-4 w-4 text-primary" />
                    <span className="text-xs mt-1.5">{a.label}</span>
                  </Link>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Conductores destacados</CardTitle>
              <CardDescription>Por score de comportamiento</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/drivers">
                Ver todos <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {topDrivers.map((d, i) => (
              <div key={d.id} className="flex items-center gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                  {i + 1}
                </div>
                <Avatar className="h-8 w-8">
                  <AvatarImage src={d.avatar} />
                  <AvatarFallback>{d.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{d.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Progress value={d.score} className="h-1 flex-1" />
                    <span className="text-[10px] text-muted-foreground">{d.score}</span>
                  </div>
                </div>
                <Badge variant={d.tier === "Platinum" ? "default" : "muted"} className="text-[10px]">
                  {d.tier}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Actividad</CardTitle>
              <CardDescription>Eventos del sistema en vivo</CardDescription>
            </div>
            <Badge variant="success" className="gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
              En vivo
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map((a, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Avatar className="h-7 w-7">
                    <AvatarImage src={a.avatar} />
                    <AvatarFallback>{a.user.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs">
                      <span className="font-medium">{a.user}</span>{" "}
                      <span className="text-muted-foreground">{a.action}</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">
                      {a.target}
                    </p>
                  </div>
                  <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                    {a.time}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
