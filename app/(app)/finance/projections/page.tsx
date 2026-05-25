"use client";

import {
  TrendingUp,
  DollarSign,
  Sparkles,
  Download,
  Target,
  Activity,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { LineChart } from "@/components/charts/line-chart";
import { BarChart } from "@/components/charts/bar-chart";
import { formatCurrency } from "@/lib/utils";

const PROJECTIONS_ES = Array.from({ length: 12 }, (_, i) => {
  const actual = i < 6;
  return {
    name: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"][i],
    actual: actual ? 980 + Math.floor(Math.sin(i / 2) * 80 + Math.random() * 90) : 0,
    forecast: 1020 + Math.floor(Math.sin(i / 2) * 60 + Math.random() * 80),
  };
});

const MAINTENANCE_PROJECTION = Array.from({ length: 12 }, (_, i) => ({
  name: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"][i],
  projected: 28 + Math.floor(Math.sin(i / 2) * 6 + Math.random() * 4),
  actual: i < 5 ? 26 + Math.floor(Math.random() * 8) : 0,
}));

const TARGETS = [
  { label: "Ingresos anuales", target: 16800000, current: 8420000, percent: 50 },
  { label: "Reducción de costos", target: 5, current: 4.2, percent: 84 },
  { label: "Adquisición de conductores", target: 1500, current: 1284, percent: 86 },
  { label: "Utilización de flota", target: 90, current: 84.2, percent: 94 },
];

export default function ProjectionsPage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Proyecciones financieras"
        description="Forecasts, escenarios y analítica predictiva potenciada por IA."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4" /> Exportar modelo
            </Button>
            <Button variant="premium" size="sm">
              <Sparkles className="h-4 w-4" /> Simular escenario
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Forecast Q3"
          value="$4,2M"
          subtext="+18% vs Q2"
          trend={{ value: 18.4 }}
          icon={TrendingUp}
          tone="success"
        />
        <StatCard
          label="Objetivo anual"
          value="$16,8M"
          subtext="50% completado"
          icon={Target}
          tone="primary"
          delay={0.05}
        />
        <StatCard
          label="Perspectiva de costos"
          value="$6,8M"
          subtext="Dentro del presupuesto"
          trend={{ value: -3.2, positive: true }}
          icon={DollarSign}
          tone="warning"
          delay={0.1}
        />
        <StatCard
          label="Score de confianza"
          value="92%"
          subtext="Alta precisión"
          icon={Activity}
          tone="info"
          delay={0.15}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Forecast vs ingresos reales</CardTitle>
              <CardDescription>Proyección anual 2025</CardDescription>
            </div>
            <Badge variant="success" className="gap-1">
              <Sparkles className="h-3 w-3" /> Forecast ML
            </Badge>
          </CardHeader>
          <CardContent>
            <LineChart
              data={PROJECTIONS_ES}
              series={[
                { key: "actual", color: "hsl(var(--success))", name: "Real ($K)" },
                { key: "forecast", color: "hsl(var(--primary))", name: "Forecast ($K)" },
              ]}
              height={300}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Objetivos anuales</CardTitle>
            <CardDescription>Progreso hacia las metas 2025</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {TARGETS.map((t) => (
              <div key={t.label}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium">{t.label}</span>
                  <span className="text-muted-foreground">{t.percent}%</span>
                </div>
                <Progress
                  value={t.percent}
                  className="h-2"
                  indicatorClassName={
                    t.percent >= 90
                      ? "bg-success"
                      : t.percent >= 70
                        ? "bg-primary"
                        : "bg-warning"
                  }
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {typeof t.current === "number" && t.current > 1000
                    ? formatCurrency(t.current)
                    : t.current}
                  {" / "}
                  {typeof t.target === "number" && t.target > 1000
                    ? formatCurrency(t.target)
                    : t.target}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Proyección de costos de mantenimiento</CardTitle>
          <CardDescription>Gasto predicho vs real ($K)</CardDescription>
        </CardHeader>
        <CardContent>
          <BarChart
            data={MAINTENANCE_PROJECTION}
            series={[
              { key: "actual", color: "hsl(var(--warning))", name: "Real" },
              { key: "projected", color: "hsl(var(--muted-foreground))", name: "Proyectado" },
            ]}
            height={280}
          />
        </CardContent>
      </Card>
    </div>
  );
}
