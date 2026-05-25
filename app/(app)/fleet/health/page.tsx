"use client";

import Link from "next/link";
import {
  HeartPulse,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  Wrench,
  Activity,
  Settings,
  Plus,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Heatmap } from "@/components/charts/heatmap";
import { vehicles } from "@/lib/mock/vehicles";
import { failureHeatmapData } from "@/lib/mock/maintenance";

const HEALTH_COMPONENTS = [
  { name: "Motor", avg: 92, vehicles: 342, color: "text-success" },
  { name: "Sistema de frenos", avg: 76, vehicles: 342, color: "text-warning" },
  { name: "Suspensión", avg: 84, vehicles: 342, color: "text-success" },
  { name: "Transmisión", avg: 89, vehicles: 342, color: "text-success" },
  { name: "Sistema eléctrico", avg: 94, vehicles: 342, color: "text-success" },
  { name: "Neumáticos", avg: 71, vehicles: 342, color: "text-warning" },
];

const UPCOMING_SERVICES = [
  { vehicle: "FL-2841", days: 2, type: "Servicio crítico de frenos", priority: "critical" },
  { vehicle: "FL-1180", days: 5, type: "Cambio de neumáticos", priority: "high" },
  { vehicle: "FL-3344", days: 7, type: "Inspección anual", priority: "medium" },
  { vehicle: "FL-0921", days: 9, type: "Revisión de suspensión", priority: "medium" },
  { vehicle: "FL-7711", days: 14, type: "Cambio de aceite", priority: "low" },
  { vehicle: "FL-2200", days: 18, type: "Servicio de refrigerante", priority: "low" },
];

export default function VehicleHealthPage() {
  const criticalVehicles = vehicles.filter((v) => v.healthScore < 70).slice(0, 8);

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Centro de salud vehicular"
        description="Monitoreo de condición mecánica, alertas preventivas y diagnóstico por componente."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4" /> Configurar diagnóstico
            </Button>
            <Button size="sm">
              <Wrench className="h-4 w-4" /> Programar servicio
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Score promedio"
          value="87"
          subtext="Toda la flota"
          trend={{ value: 2.4 }}
          icon={HeartPulse}
          tone="success"
        />
        <StatCard
          label="Alertas críticas"
          value="4"
          subtext="2 requieren servicio hoy"
          trend={{ value: -50, positive: true }}
          icon={AlertTriangle}
          tone="destructive"
          delay={0.05}
        />
        <StatCard
          label="Score preventivo"
          value="92%"
          subtext="Servicios realizados a tiempo"
          trend={{ value: 4.1 }}
          icon={CheckCircle2}
          tone="primary"
          delay={0.1}
        />
        <StatCard
          label="Próximos servicios"
          value="38"
          subtext="Próximos 30 días"
          icon={Calendar}
          tone="info"
          delay={0.15}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Salud por componente</CardTitle>
            <CardDescription>Score promedio por sistema crítico</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {HEALTH_COMPONENTS.map((c) => (
              <div key={c.name}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Activity className={`h-4 w-4 ${c.color}`} />
                    <span className="text-sm font-medium">{c.name}</span>
                  </div>
                  <span className="text-sm font-semibold">{c.avg}/100</span>
                </div>
                <Progress
                  value={c.avg}
                  className="h-2"
                  indicatorClassName={
                    c.avg > 85 ? "bg-success" : c.avg > 70 ? "bg-warning" : "bg-destructive"
                  }
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  {c.vehicles} vehículos monitoreados
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Próximos servicios</CardTitle>
              <CardDescription>Próximos 30 días</CardDescription>
            </div>
            <Button variant="ghost" size="icon-sm">
              <Plus className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {UPCOMING_SERVICES.map((s) => (
              <div
                key={s.vehicle}
                className="flex items-center gap-3 p-3 rounded-lg border border-border/70 hover:bg-muted/30 cursor-pointer"
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                    s.priority === "critical"
                      ? "bg-destructive/10 text-destructive"
                      : s.priority === "high"
                        ? "bg-warning/10 text-warning"
                        : s.priority === "medium"
                          ? "bg-info/10 text-info"
                          : "bg-muted text-muted-foreground"
                  }`}
                >
                  <Wrench className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{s.vehicle}</p>
                  <p className="text-xs text-muted-foreground truncate">{s.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold">
                    {s.days === 0 ? "Hoy" : `${s.days}d`}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Mapa de calor de salud</CardTitle>
          <CardDescription>Fallas de componentes en las últimas 6 semanas · por día de semana</CardDescription>
        </CardHeader>
        <CardContent>
          <Heatmap
            data={failureHeatmapData}
            rows={["S1", "S2", "S3", "S4", "S5", "S6"]}
            cols={["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"]}
            max={25}
            label="Incidentes de falla"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Vehículos que requieren atención</CardTitle>
          <CardDescription>Ordenados por score de salud</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2">
            {criticalVehicles.map((v) => (
              <Link
                key={v.id}
                href={`/fleet/vehicles/${v.id}`}
                className="flex items-center gap-3 rounded-lg border border-border/70 p-3 hover:bg-muted/30 hover:border-border transition-colors"
              >
                <div className="h-10 w-14 rounded-md bg-muted overflow-hidden shrink-0">
                  <img src={v.image} alt="" className="h-full w-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-semibold">{v.id}</p>
                    <Badge
                      variant={v.healthScore < 60 ? "destructive" : "warning"}
                      className="text-[10px]"
                    >
                      {v.healthScore}/100
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">
                    {v.brand} {v.model} · {v.driver ?? "Sin asignar"}
                  </p>
                  <Progress
                    value={v.healthScore}
                    className="h-1"
                    indicatorClassName={
                      v.healthScore < 50 ? "bg-destructive" : v.healthScore < 70 ? "bg-warning" : "bg-success"
                    }
                  />
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
