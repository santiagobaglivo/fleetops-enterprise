"use client";

import {
  AlertTriangle,
  TrendingUp,
  Wrench,
  Activity,
  Clock,
  DollarSign,
  Download,
  Sparkles,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart } from "@/components/charts/bar-chart";
import { DonutChart } from "@/components/charts/donut-chart";
import { Heatmap } from "@/components/charts/heatmap";
import {
  failureAnalytics,
  failureByCategory,
  failureByModel,
  failureHeatmapData,
} from "@/lib/mock/maintenance";

const INSIGHTS = [
  {
    title: "Frenos representan el 47% de incidentes",
    description: "Chevrolet Onix concentra el 38% de las fallas de frenos.",
    severity: "high",
  },
  {
    title: "Brecha de mantenimiento en fines de semana",
    description: "60% más fallas detectadas los lunes después de operación los fines de semana.",
    severity: "medium",
  },
  {
    title: "Patrón de desgaste de neumáticos",
    description: "Vehículos en rutas del norte muestran desgaste 2,3 veces más rápido.",
    severity: "medium",
  },
];

const FAILURE_BY_CATEGORY_ES = [
  { name: "Sistema de frenos", value: 47, color: "hsl(var(--destructive))" },
  { name: "Motor", value: 34, color: "hsl(var(--warning))" },
  { name: "Suspensión", value: 28, color: "hsl(var(--info))" },
  { name: "Sistema eléctrico", value: 24, color: "hsl(var(--primary))" },
  { name: "Neumáticos", value: 31, color: "hsl(var(--success))" },
  { name: "Transmisión", value: 18, color: "hsl(var(--muted-foreground))" },
];

const FAILURE_BY_MODEL_ES = failureByModel.map((m) => ({
  name: m.name,
  failures: m.failures,
  fleet: m.fleet,
}));

export default function FailureAnalyticsPage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Análisis de fallas"
        description="Insights profundos sobre patrones de falla, problemas recurrentes y comparativas entre modelos."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4" /> Exportar reporte
            </Button>
            <Button variant="premium" size="sm">
              <Sparkles className="h-4 w-4" /> Análisis profundo IA
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <StatCard
          label="Fallas totales (90d)"
          value={failureAnalytics.totalFailures}
          trend={{ value: -12.3, positive: true }}
          icon={AlertTriangle}
          tone="destructive"
        />
        <StatCard
          label="Problemas recurrentes"
          value={failureAnalytics.recurringIssues}
          subtext="Mismo vehículo, 2+ veces"
          icon={Activity}
          tone="warning"
          delay={0.05}
        />
        <StatCard
          label="Más común"
          value="Frenos"
          subtext="47 incidentes"
          icon={Wrench}
          tone="primary"
          delay={0.1}
        />
        <StatCard
          label="Costo promedio"
          value={`$${failureAnalytics.avgRepairCost}`}
          trend={{ value: 4.2 }}
          icon={DollarSign}
          tone="info"
          delay={0.15}
        />
        <StatCard
          label="Downtime promedio"
          value={`${failureAnalytics.avgDowntimeHours}h`}
          trend={{ value: -8.4, positive: true }}
          icon={Clock}
          tone="success"
          delay={0.2}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Fallas por categoría</CardTitle>
            <CardDescription>Últimos 90 días</CardDescription>
          </CardHeader>
          <CardContent>
            <DonutChart data={FAILURE_BY_CATEGORY_ES} centerValue="187" centerLabel="Fallas" />
            <div className="mt-4 space-y-1.5">
              {FAILURE_BY_CATEGORY_ES.map((c) => (
                <div key={c.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                    <span>{c.name}</span>
                  </div>
                  <span className="font-medium">{c.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Tasa de fallas por modelo</CardTitle>
            <CardDescription>Fallas vs tamaño de flota</CardDescription>
          </CardHeader>
          <CardContent>
            <BarChart
              data={FAILURE_BY_MODEL_ES}
              series={[
                { key: "failures", color: "hsl(var(--destructive))", name: "Fallas" },
                { key: "fleet", color: "hsl(var(--muted-foreground))", name: "Flota" },
              ]}
              height={300}
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Mapa de calor de fallas</CardTitle>
            <CardDescription>Incidentes por semana y día</CardDescription>
          </CardHeader>
          <CardContent>
            <Heatmap
              data={failureHeatmapData}
              rows={["S1", "S2", "S3", "S4", "S5", "S6"]}
              cols={["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"]}
              max={25}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              Insights con IA
            </CardTitle>
            <CardDescription>Patrones detectados</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {INSIGHTS.map((i, idx) => (
              <div
                key={idx}
                className={`rounded-lg border p-3 ${
                  i.severity === "high"
                    ? "border-destructive/30 bg-destructive/5"
                    : "border-warning/30 bg-warning/5"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <AlertTriangle
                    className={`h-3.5 w-3.5 ${
                      i.severity === "high" ? "text-destructive" : "text-warning"
                    }`}
                  />
                  <span className="text-sm font-semibold">{i.title}</span>
                </div>
                <p className="text-xs text-muted-foreground">{i.description}</p>
              </div>
            ))}
            <Button variant="outline" size="sm" className="w-full">
              <TrendingUp className="h-4 w-4" /> Ver todos los insights
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
