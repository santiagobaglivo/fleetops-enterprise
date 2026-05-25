"use client";

import Link from "next/link";
import {
  Truck,
  CheckCircle2,
  Wrench,
  AlertOctagon,
  TrendingUp,
  TrendingDown,
  Activity,
  Fuel,
  HeartPulse,
  ArrowRight,
  Plus,
  Download,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AreaChart } from "@/components/charts/area-chart";
import { BarChart } from "@/components/charts/bar-chart";
import { DonutChart } from "@/components/charts/donut-chart";
import { FleetMap } from "@/components/shared/fleet-map";
import { Progress } from "@/components/ui/progress";
import { Sparkline } from "@/components/charts/sparkline";
import {
  fleetTimeline,
  fleetCostBreakdown,
  vehicleStats,
  vehicles,
} from "@/lib/mock/vehicles";

export default function FleetDashboardPage() {
  const criticalVehicles = vehicles.filter((v) => v.healthScore < 70).slice(0, 4);

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Operaciones de flota"
        description="Visión en tiempo real del estado, utilización y salud operativa de la flota."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4" /> Exportar
            </Button>
            <Button variant="default" size="sm" asChild>
              <Link href="/fleet/vehicles">
                <Plus className="h-4 w-4" /> Agregar vehículo
              </Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Flota total"
          value={vehicleStats.total}
          subtext={`${vehicleStats.utilizationRate}% de utilización`}
          trend={{ value: 2.1 }}
          icon={Truck}
          tone="primary"
        />
        <StatCard
          label="Activos"
          value={vehicleStats.active}
          subtext={`${vehicleStats.rented} alquilados ahora`}
          trend={{ value: 4.8 }}
          icon={CheckCircle2}
          tone="success"
          delay={0.05}
        />
        <StatCard
          label="En mantenimiento"
          value={vehicleStats.maintenance}
          subtext="12 programados esta semana"
          trend={{ value: -8.4, positive: true }}
          icon={Wrench}
          tone="warning"
          delay={0.1}
        />
        <StatCard
          label="Fuera de servicio"
          value={vehicleStats.outOfService}
          subtext="2 esperando repuestos"
          trend={{ value: -33.3, positive: true }}
          icon={AlertOctagon}
          tone="destructive"
          delay={0.15}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Actividad de la flota</CardTitle>
              <CardDescription>30 días · distribución operativa</CardDescription>
            </div>
            <div className="flex items-center gap-2 text-xs">
              {[
                { l: "Activos", c: "bg-primary" },
                { l: "Alquilados", c: "bg-info" },
                { l: "Mantenimiento", c: "bg-warning" },
              ].map((x) => (
                <div key={x.l} className="flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${x.c}`} />
                  {x.l}
                </div>
              ))}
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
              height={300}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Distribución de salud</CardTitle>
            <CardDescription>Score de salud de toda la flota</CardDescription>
          </CardHeader>
          <CardContent>
            <DonutChart
              data={[
                { name: "Saludable (>85)", value: 248, color: "hsl(var(--success))" },
                { name: "Bueno (70-85)", value: 72, color: "hsl(var(--info))" },
                { name: "Alerta (50-70)", value: 16, color: "hsl(var(--warning))" },
                { name: "Crítico (<50)", value: 6, color: "hsl(var(--destructive))" },
              ]}
              centerValue={`${vehicleStats.avgHealth}`}
              centerLabel="Promedio"
              height={200}
            />
            <Button variant="outline" className="w-full mt-4" size="sm" asChild>
              <Link href="/fleet/health">
                Ir al centro de salud <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Mapa de flota en vivo</CardTitle>
              <CardDescription>Tracking GPS en tiempo real</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/fleet/map">
                Expandir <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <FleetMap height={420} />
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Costo operativo (mes)</CardTitle>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-2xl font-semibold">$284K</span>
                <span className="text-xs text-success flex items-center gap-0.5">
                  <TrendingDown className="h-3 w-3" /> 4,2%
                </span>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <Sparkline data={[120, 132, 128, 135, 142, 138, 134, 130, 128, 124]} height={60} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Fuel className="h-4 w-4 text-info" /> Consumo de combustible
              </CardTitle>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-2xl font-semibold">{vehicleStats.fuelEfficiency} L</span>
                <span className="text-xs text-muted-foreground">/100km</span>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <Progress value={78} className="h-2" />
              <p className="mt-2 text-xs text-muted-foreground">
                4% mejor que el promedio del rubro
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Activity className="h-4 w-4 text-success" /> Utilización
              </CardTitle>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-2xl font-semibold">{vehicleStats.utilizationRate}%</span>
                <span className="text-xs text-success flex items-center gap-0.5">
                  <TrendingUp className="h-3 w-3" /> 3,6%
                </span>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <Progress value={vehicleStats.utilizationRate} className="h-2" indicatorClassName="bg-success" />
              <p className="mt-2 text-xs text-muted-foreground">
                Por encima del objetivo del 80%
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Desglose de costos operativos</CardTitle>
            <CardDescription>Por mes y categoría</CardDescription>
          </CardHeader>
          <CardContent>
            <BarChart
              data={fleetCostBreakdown}
              series={[
                { key: "fuel", color: "hsl(var(--primary))", name: "Combustible" },
                { key: "maintenance", color: "hsl(var(--warning))", name: "Mantenimiento" },
                { key: "insurance", color: "hsl(var(--info))", name: "Seguros" },
                { key: "other", color: "hsl(var(--muted-foreground))", name: "Otros" },
              ]}
              stacked
              height={280}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <HeartPulse className="h-4 w-4 text-destructive" />
                Vehículos críticos
              </CardTitle>
              <CardDescription>Requieren atención inmediata</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {criticalVehicles.map((v) => (
              <Link
                key={v.id}
                href={`/fleet/vehicles/${v.id}`}
                className="block rounded-lg border border-border/70 p-3 hover:border-destructive/50 hover:bg-destructive/5 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-sm font-semibold">{v.id}</p>
                    <p className="text-xs text-muted-foreground">
                      {v.brand} {v.model} · {v.plate}
                    </p>
                  </div>
                  <Badge variant="destructive" className="text-[10px]">
                    {v.healthScore}/100
                  </Badge>
                </div>
                <Progress
                  value={v.healthScore}
                  className="h-1"
                  indicatorClassName={
                    v.healthScore < 50
                      ? "bg-destructive"
                      : v.healthScore < 70
                        ? "bg-warning"
                        : "bg-success"
                  }
                />
              </Link>
            ))}
            <Button variant="outline" className="w-full" size="sm" asChild>
              <Link href="/fleet/health">Ver todos <ArrowRight className="h-3.5 w-3.5" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
