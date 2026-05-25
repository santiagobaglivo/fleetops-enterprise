"use client";

import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  TrendingUp,
  ArrowUpRight,
  Sparkles,
  Zap,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AreaChart } from "@/components/charts/area-chart";
import { DonutChart } from "@/components/charts/donut-chart";
import { tickets, operationsStats, ticketsTrend } from "@/lib/mock/operations";

const CRITICAL_EVENTS = tickets.filter((t) => t.priority === "critical" || t.priority === "high");

const PRIORITY_LABEL: Record<string, string> = {
  critical: "Crítica",
  high: "Alta",
  medium: "Media",
  low: "Baja",
};

const TIMELINE = [
  { time: "09:14", event: "Ticket crítico TCK-4821 escalado", type: "critical" },
  { time: "08:42", event: "Conductor Marcus Chen reportó problema de frenos", type: "alert" },
  { time: "08:00", event: "Tracking GPS restaurado para FL-1209", type: "info" },
  { time: "07:30", event: "Workflow de pre-inspección diaria activado", type: "info" },
  { time: "06:45", event: "Lote de recordatorios de pago enviado (47 conductores)", type: "info" },
  { time: "06:00", event: "Mantenimiento programado · 12 vehículos", type: "info" },
];

const TICKETS_BY_CAT_ES = [
  { name: "Mantenimiento", value: 42, color: "hsl(var(--primary))" },
  { name: "Seguridad", value: 18, color: "hsl(var(--destructive))" },
  { name: "Telemetría", value: 24, color: "hsl(var(--info))" },
  { name: "Finanzas", value: 31, color: "hsl(var(--warning))" },
  { name: "Cumplimiento", value: 15, color: "hsl(var(--success))" },
];

export default function OperationsCenterPage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Centro operativo"
        description="Control central de operaciones en vivo · alertas, escalamientos y monitoreo de workflows."
        badges={
          <Badge variant="success" className="gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
            Operaciones online
          </Badge>
        }
        actions={
          <>
            <Button variant="outline" size="sm">
              <Sparkles className="h-4 w-4" /> Diagnóstico
            </Button>
            <Button size="sm">
              <Zap className="h-4 w-4" /> Ejecutar workflow
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Tickets abiertos"
          value={operationsStats.openTickets}
          subtext={`${operationsStats.criticalAlerts} críticos`}
          icon={Activity}
          tone="primary"
        />
        <StatCard
          label="Resueltos hoy"
          value={operationsStats.resolvedToday}
          trend={{ value: 12 }}
          icon={CheckCircle2}
          tone="success"
          delay={0.05}
        />
        <StatCard
          label="Tiempo de resolución"
          value={`${operationsStats.avgResolutionHours}h`}
          trend={{ value: -14, positive: true }}
          icon={Clock}
          tone="info"
          delay={0.1}
        />
        <StatCard
          label="Cumplimiento de SLA"
          value={`${operationsStats.slaCompliance}%`}
          subtext="Objetivo: 95%"
          trend={{ value: 1.2 }}
          icon={TrendingUp}
          tone="success"
          delay={0.15}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Tendencia de tickets</CardTitle>
            <CardDescription>Abiertos vs resueltos · últimos 14 días</CardDescription>
          </CardHeader>
          <CardContent>
            <AreaChart
              data={ticketsTrend}
              series={[
                { key: "opened", color: "hsl(var(--destructive))", name: "Abiertos" },
                { key: "resolved", color: "hsl(var(--success))", name: "Resueltos" },
              ]}
              height={280}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Por categoría</CardTitle>
            <CardDescription>Distribución este mes</CardDescription>
          </CardHeader>
          <CardContent>
            <DonutChart data={TICKETS_BY_CAT_ES} centerValue="130" centerLabel="Tickets" />
            <div className="mt-4 space-y-1.5">
              {TICKETS_BY_CAT_ES.map((c) => (
                <div key={c.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                    {c.name}
                  </div>
                  <span className="font-medium">{c.value}</span>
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
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-destructive" /> Eventos críticos
              </CardTitle>
              <CardDescription>Casos de alta prioridad que requieren acción</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/operations/tickets">
                Todos los tickets <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {CRITICAL_EVENTS.map((t) => (
              <div
                key={t.id}
                className="flex items-start gap-3 p-3 rounded-lg border border-destructive/20 bg-destructive/5"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-destructive/15 text-destructive shrink-0">
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold">{t.id}</span>
                    <Badge variant="destructive" className="text-[10px]">
                      {PRIORITY_LABEL[t.priority]}
                    </Badge>
                    <Badge variant="muted" className="text-[10px]">{t.category}</Badge>
                  </div>
                  <p className="text-sm font-medium mt-1">{t.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{t.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t.assignee} · SLA: {t.sla}h
                  </p>
                </div>
                <Button variant="destructive" size="sm" className="shrink-0">
                  Resolver
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Timeline de eventos en vivo</CardTitle>
            <CardDescription>Eventos operativos de hoy</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative space-y-4 pl-5">
              <div className="absolute left-1.5 top-1.5 bottom-1.5 w-px bg-border" />
              {TIMELINE.map((t, i) => (
                <div key={i} className="relative">
                  <div
                    className={`absolute -left-[14px] top-1 h-2.5 w-2.5 rounded-full ring-4 ring-background ${
                      t.type === "critical"
                        ? "bg-destructive"
                        : t.type === "alert"
                          ? "bg-warning"
                          : "bg-primary"
                    }`}
                  />
                  <div>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                      {t.time}
                    </p>
                    <p className="text-sm mt-0.5">{t.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
