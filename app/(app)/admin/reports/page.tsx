"use client";

import {
  Download,
  Plus,
  Calendar,
  Clock,
  TrendingUp,
  DollarSign,
  Users,
  Truck,
  Wrench,
  Activity,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AreaChart } from "@/components/charts/area-chart";
import { BarChart } from "@/components/charts/bar-chart";
import { revenueVsCost } from "@/lib/mock/finance";
import { fleetCostBreakdown } from "@/lib/mock/vehicles";

const REPORT_TEMPLATES = [
  {
    icon: DollarSign,
    title: "Performance financiera",
    description: "Análisis de ingresos, costos, P&L y flujo de caja",
    last: "Hace 2 días",
    runs: 187,
    color: "bg-success/10 text-success",
  },
  {
    icon: Truck,
    title: "Operaciones de flota",
    description: "Utilización, kilometraje y métricas operativas",
    last: "Hace 1 día",
    runs: 218,
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Users,
    title: "Performance de conductores",
    description: "Scores, ingresos y satisfacción del cliente",
    last: "Hace 3 horas",
    runs: 412,
    color: "bg-info/10 text-info",
  },
  {
    icon: Wrench,
    title: "Resumen de mantenimiento",
    description: "Servicios, costos, downtime e inventario de repuestos",
    last: "Hace 1 semana",
    runs: 96,
    color: "bg-warning/10 text-warning",
  },
  {
    icon: Activity,
    title: "Salud operativa",
    description: "Tickets, escalamientos y cumplimiento de SLA",
    last: "Hace 5 horas",
    runs: 234,
    color: "bg-destructive/10 text-destructive",
  },
  {
    icon: TrendingUp,
    title: "Crecimiento y adquisición",
    description: "Nuevos conductores, churn, lifetime value, ROI",
    last: "Ayer",
    runs: 142,
    color: "bg-primary/10 text-primary",
  },
];

const SCHEDULED = [
  { name: "Brief ejecutivo semanal", frequency: "Cada lunes 08:00", recipients: 5 },
  { name: "Reporte financiero mensual", frequency: "Primer día del mes", recipients: 12 },
  { name: "Snapshot operativo diario", frequency: "Diario 07:00", recipients: 8 },
  { name: "Reporte trimestral al directorio", frequency: "Cierre de trimestre", recipients: 6 },
];

export default function ReportsPage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Reportes y analítica"
        description="Reportes exportables, envíos programados y analítica avanzada."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4" /> Programar
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4" /> Reporte custom
            </Button>
          </>
        }
      />

      <Tabs defaultValue="library">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="library">Biblioteca</TabsTrigger>
          <TabsTrigger value="scheduled">Programados</TabsTrigger>
          <TabsTrigger value="analytics">Analítica en vivo</TabsTrigger>
        </TabsList>

        <TabsContent value="library">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {REPORT_TEMPLATES.map((r) => (
              <Card key={r.title} className="hover:shadow-elevated transition-shadow cursor-pointer">
                <CardHeader>
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${r.color}`}>
                    <r.icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-base mt-3">{r.title}</CardTitle>
                  <CardDescription>{r.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {r.last}
                    </span>
                    <span>{r.runs} ejecuciones</span>
                  </div>
                  <div className="flex items-center gap-2 mt-4">
                    <Button variant="outline" size="sm" className="flex-1">
                      Ejecutar
                    </Button>
                    <Button variant="ghost" size="icon-sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="scheduled">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Reportes programados</CardTitle>
                <CardDescription>Envío automatizado a stakeholders</CardDescription>
              </div>
              <Button size="sm">
                <Plus className="h-4 w-4" /> Agregar programación
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {SCHEDULED.map((s, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-lg border border-border/70">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-info/10 text-info">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{s.name}</p>
                      <p className="text-xs text-muted-foreground">{s.frequency}</p>
                    </div>
                    <Badge variant="muted">{s.recipients} destinatarios</Badge>
                    <Badge variant="success">Activo</Badge>
                    <Button variant="ghost" size="sm">Editar</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Performance de ingresos</CardTitle>
                <CardDescription>Tendencia 12 meses</CardDescription>
              </CardHeader>
              <CardContent>
                <AreaChart
                  data={revenueVsCost}
                  series={[{ key: "revenue", color: "hsl(var(--success))", name: "Ingresos" }]}
                  height={260}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Desglose de costos</CardTitle>
                <CardDescription>Costos operativos por categoría</CardDescription>
              </CardHeader>
              <CardContent>
                <BarChart
                  data={fleetCostBreakdown}
                  series={[
                    { key: "fuel", color: "hsl(var(--primary))", name: "Combustible" },
                    { key: "maintenance", color: "hsl(var(--warning))", name: "Mantenimiento" },
                  ]}
                  stacked
                  height={260}
                />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
