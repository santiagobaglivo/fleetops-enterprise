"use client";

import Link from "next/link";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Download,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AreaChart } from "@/components/charts/area-chart";
import { BarChart } from "@/components/charts/bar-chart";
import { DonutChart } from "@/components/charts/donut-chart";
import { Sparkline } from "@/components/charts/sparkline";
import { financeKpis, revenueVsCost } from "@/lib/mock/finance";
import { fleetCostBreakdown } from "@/lib/mock/vehicles";
import { formatCurrency } from "@/lib/utils";

const COLLECTION_STATUS_ES = [
  { name: "Pagado", value: 1184, color: "hsl(var(--success))" },
  { name: "Pendiente", value: 87, color: "hsl(var(--warning))" },
  { name: "Atrasado", value: 34, color: "hsl(var(--info))" },
  { name: "Vencido", value: 47, color: "hsl(var(--destructive))" },
];

export default function FinanceDashboardPage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Dashboard financiero"
        description="Ingresos, costos, cobranzas y salud financiera de un vistazo."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4" /> Exportar
            </Button>
            <Button variant="premium" size="sm">
              <Sparkles className="h-4 w-4" /> Forecast IA
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Ingresos del mes"
          value={formatCurrency(financeKpis.monthlyRevenue)}
          trend={{ value: 12.4 }}
          icon={DollarSign}
          tone="success"
          sparkline={<Sparkline data={[820, 880, 920, 980, 1080, 1180, 1284]} color="hsl(var(--success))" />}
        />
        <StatCard
          label="Beneficio neto"
          value={formatCurrency(financeKpis.netProfit)}
          subtext={`${financeKpis.grossMargin}% margen bruto`}
          trend={{ value: 8.7 }}
          icon={TrendingUp}
          tone="primary"
          delay={0.05}
          sparkline={<Sparkline data={[280, 310, 340, 360, 380, 400, 412]} color="hsl(var(--primary))" />}
        />
        <StatCard
          label="Costos operativos"
          value={formatCurrency(financeKpis.operationalCost)}
          trend={{ value: -4.2, positive: true }}
          icon={TrendingDown}
          tone="warning"
          delay={0.1}
          sparkline={<Sparkline data={[620, 600, 590, 580, 575, 572, 568]} color="hsl(var(--warning))" />}
        />
        <StatCard
          label="Monto vencido"
          value={formatCurrency(financeKpis.overdueAmount)}
          subtext={`${financeKpis.delinquencyRate}% tasa de morosidad`}
          trend={{ value: 12.5 }}
          icon={AlertCircle}
          tone="destructive"
          delay={0.15}
          sparkline={<Sparkline data={[38, 40, 41, 44, 46, 47, 47]} color="hsl(var(--destructive))" />}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Ingresos vs costos</CardTitle>
              <CardDescription>Desglose mensual · YTD 2025</CardDescription>
            </div>
            <div className="flex items-center gap-2 text-xs">
              {[
                { l: "Ingresos", c: "bg-success" },
                { l: "Costos", c: "bg-warning" },
                { l: "Beneficio", c: "bg-primary" },
              ].map((x) => (
                <div key={x.l} className="flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${x.c}`} /> {x.l}
                </div>
              ))}
            </div>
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
            <CardTitle>Estado de cobranzas</CardTitle>
            <CardDescription>Por estado de pago</CardDescription>
          </CardHeader>
          <CardContent>
            <DonutChart
              data={COLLECTION_STATUS_ES}
              centerValue={`${financeKpis.collectionRate}%`}
              centerLabel="Pagado"
            />
            <div className="mt-4 space-y-2">
              {COLLECTION_STATUS_ES.map((c) => (
                <div key={c.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                    {c.name}
                  </div>
                  <span className="font-medium">{c.value}</span>
                </div>
              ))}
            </div>
            <Button variant="outline" size="sm" className="w-full mt-4" asChild>
              <Link href="/finance/collections">
                Gestionar <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Distribución de costos</CardTitle>
            <CardDescription>Por categoría y mes</CardDescription>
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
              height={300}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" /> Insights financieros
            </CardTitle>
            <CardDescription>Recomendaciones con IA</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              {
                title: "Ingresos superan el forecast por 8,4%",
                description: "Trayectoria Q2 sugiere $4,2M totales",
                tone: "success",
              },
              {
                title: "Costos de combustible 4,2% sobre baseline",
                description: "Recomendamos programa de capacitación en eficiencia",
                tone: "warning",
              },
              {
                title: "47 conductores elegibles para cobranza",
                description: "Recupero estimado: $47K",
                tone: "destructive",
              },
              {
                title: "Mantenimiento bajo presupuesto",
                description: "Ahorro de 8% vs promedio Q1",
                tone: "info",
              },
            ].map((i, idx) => (
              <div
                key={idx}
                className={`rounded-lg border p-3 ${
                  i.tone === "success"
                    ? "border-success/30 bg-success/5"
                    : i.tone === "warning"
                      ? "border-warning/30 bg-warning/5"
                      : i.tone === "destructive"
                        ? "border-destructive/30 bg-destructive/5"
                        : "border-info/30 bg-info/5"
                }`}
              >
                <p className="text-sm font-semibold">{i.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{i.description}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
