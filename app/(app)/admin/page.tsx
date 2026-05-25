"use client";

import {
  Crown,
  DollarSign,
  Users,
  Truck,
  Activity,
  TrendingUp,
  TrendingDown,
  Sparkles,
  Download,
  Globe,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AreaChart } from "@/components/charts/area-chart";
import { BarChart } from "@/components/charts/bar-chart";
import { Sparkline } from "@/components/charts/sparkline";
import { executiveKpis } from "@/lib/mock/admin";
import { revenueVsCost } from "@/lib/mock/finance";
import { driversByTier } from "@/lib/mock/drivers";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/utils";

const REGIONAL_PERFORMANCE = [
  { name: "Buenos Aires", revenue: 5840, drivers: 487, utilization: 88 },
  { name: "Córdoba", revenue: 2980, drivers: 218, utilization: 84 },
  { name: "Rosario", revenue: 2418, drivers: 187, utilization: 82 },
  { name: "Mendoza", revenue: 1840, drivers: 142, utilization: 79 },
  { name: "Tucumán", revenue: 980, drivers: 124, utilization: 76 },
  { name: "La Plata", revenue: 762, drivers: 126, utilization: 78 },
];

export default function ExecutiveDashboardPage() {
  return (
    <div className="p-6 space-y-6 bg-gradient-mesh">
      <PageHeader
        title="Dashboard ejecutivo"
        description="Visión estratégica · objetivos anuales, performance regional y métricas clave del negocio."
        badges={
          <Badge variant="default" className="gap-1.5">
            <Crown className="h-3 w-3" /> Vista ejecutiva
          </Badge>
        }
        actions={
          <>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4" /> Exportar
            </Button>
            <Button variant="premium" size="sm">
              <Sparkles className="h-4 w-4" /> Brief IA
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard
          label="Ingresos anuales"
          value={`$${(executiveKpis.revenue.value / 1000000).toFixed(1)}M`}
          trend={{ value: executiveKpis.revenue.change }}
          icon={DollarSign}
          tone="success"
          sparkline={<Sparkline data={[10, 11, 12, 13, 14, 14.5, 14.8]} color="hsl(var(--success))" />}
        />
        <StatCard
          label="Total de conductores"
          value={formatNumber(executiveKpis.drivers.value)}
          trend={{ value: executiveKpis.drivers.change }}
          icon={Users}
          tone="primary"
          delay={0.05}
          sparkline={<Sparkline data={[1100, 1150, 1180, 1210, 1240, 1265, 1284]} color="hsl(var(--primary))" />}
        />
        <StatCard
          label="Tamaño de flota"
          value={formatNumber(executiveKpis.vehicles.value)}
          trend={{ value: executiveKpis.vehicles.change }}
          icon={Truck}
          tone="info"
          delay={0.1}
          sparkline={<Sparkline data={[320, 325, 330, 332, 335, 340, 342]} color="hsl(var(--info))" />}
        />
        <StatCard
          label="Utilización"
          value={formatPercent(executiveKpis.utilization.value)}
          trend={{ value: executiveKpis.utilization.change }}
          icon={Activity}
          tone="warning"
          delay={0.15}
          sparkline={<Sparkline data={[80, 81, 82, 82.5, 83, 83.5, 84.2]} color="hsl(var(--warning))" />}
        />
        <StatCard
          label="Satisfacción"
          value={formatPercent(executiveKpis.satisfaction.value)}
          trend={{ value: executiveKpis.satisfaction.change }}
          icon={TrendingUp}
          tone="success"
          delay={0.2}
          sparkline={<Sparkline data={[88, 89, 90, 90.5, 91, 91.5, 92.1]} color="hsl(var(--success))" />}
        />
        <StatCard
          label="Costos totales"
          value={`$${(executiveKpis.costs.value / 1000000).toFixed(1)}M`}
          trend={{ value: executiveKpis.costs.change, positive: executiveKpis.costs.change < 0 }}
          icon={TrendingDown}
          tone="destructive"
          delay={0.25}
          sparkline={<Sparkline data={[7.2, 7.1, 7.0, 6.9, 6.85, 6.82, 6.84]} color="hsl(var(--destructive))" />}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Performance anual</CardTitle>
            <CardDescription>Trayectoria de ingresos, costos y beneficio</CardDescription>
          </CardHeader>
          <CardContent>
            <AreaChart
              data={revenueVsCost}
              series={[
                { key: "revenue", color: "hsl(var(--success))", name: "Ingresos" },
                { key: "cost", color: "hsl(var(--warning))", name: "Costos" },
                { key: "profit", color: "hsl(var(--primary))", name: "Beneficio" },
              ]}
              height={300}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Mix por nivel</CardTitle>
            <CardDescription>Calidad de la base de conductores</CardDescription>
          </CardHeader>
          <CardContent>
            <BarChart
              data={driversByTier}
              series={[{ key: "value", color: "hsl(var(--primary))" }]}
              layout="vertical"
              height={260}
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-primary" /> Performance regional
            </CardTitle>
            <CardDescription>Ingresos y utilización por región</CardDescription>
          </div>
          <Button variant="outline" size="sm">Ver mapa</Button>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {REGIONAL_PERFORMANCE.map((r) => (
              <Card key={r.name} className="border-border/70 hover:shadow-elevated transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-semibold">{r.name}</h4>
                    <Badge variant={r.utilization > 85 ? "success" : r.utilization > 80 ? "info" : "warning"}>
                      {r.utilization}%
                    </Badge>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Ingresos (K)</span>
                      <span className="font-semibold">{formatCurrency(r.revenue * 1000)}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Conductores</span>
                      <span className="font-semibold">{r.drivers}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
