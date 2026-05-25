"use client";

import {
  Wrench,
  Plus,
  Calendar,
  CheckCircle2,
  Package,
  Building,
  User,
  DollarSign,
  Filter,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { maintenanceOrders } from "@/lib/mock/maintenance";
import { formatCurrency, formatDate } from "@/lib/utils";

const WORKSHOPS = [
  { name: "Taller A · Buenos Aires", capacity: 12, busy: 9, rating: 4.8, technicians: 6 },
  { name: "Taller B · Rosario", capacity: 8, busy: 5, rating: 4.6, technicians: 4 },
  { name: "Taller C · Córdoba", capacity: 6, busy: 3, rating: 4.7, technicians: 3 },
  { name: "Taller D · Mendoza", capacity: 4, busy: 2, rating: 4.5, technicians: 2 },
];

const STATUS_LABEL: Record<string, string> = {
  completed: "Completado",
  "in-progress": "En progreso",
  scheduled: "Programado",
  "pending-parts": "Esperando repuestos",
};

const STATUS_VARIANT: Record<string, "success" | "info" | "warning" | "muted" | "destructive"> = {
  completed: "success",
  "in-progress": "info",
  scheduled: "muted",
  "pending-parts": "warning",
};

const PRIORITY_LABEL: Record<string, string> = {
  critical: "Crítica",
  high: "Alta",
  medium: "Media",
  low: "Baja",
};

const PRIORITY_VARIANT: Record<string, "destructive" | "warning" | "info" | "muted"> = {
  critical: "destructive",
  high: "warning",
  medium: "info",
  low: "muted",
};

const TYPE_LABEL: Record<string, string> = {
  Preventive: "Preventivo",
  Corrective: "Correctivo",
  Inspection: "Inspección",
  Emergency: "Emergencia",
};

const CALENDAR_DAYS = Array.from({ length: 35 }, (_, i) => {
  const date = i - 5;
  return {
    day: date <= 0 ? "" : date > 31 ? "" : String(date),
    events: date === 25 ? 3 : date === 26 ? 1 : date === 28 ? 2 : date === 29 ? 1 : 0,
  };
});

export default function MaintenancePage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Mantenimiento y reparaciones"
        description="Gestión de órdenes de mantenimiento, talleres, repuestos y programación de servicios."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4" /> Ver calendario
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4" /> Nueva orden
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Órdenes activas" value="38" subtext="12 en progreso" icon={Wrench} tone="primary" />
        <StatCard
          label="Completadas (mes)"
          value="142"
          subtext="vs 128 el mes anterior"
          trend={{ value: 10.9 }}
          icon={CheckCircle2}
          tone="success"
          delay={0.05}
        />
        <StatCard
          label="Esperando repuestos"
          value="7"
          subtext="Demora promedio 3 días"
          icon={Package}
          tone="warning"
          delay={0.1}
        />
        <StatCard
          label="Costo mensual"
          value="$28,4K"
          subtext="-8% bajo presupuesto"
          trend={{ value: -8.2, positive: true }}
          icon={DollarSign}
          tone="info"
          delay={0.15}
        />
      </div>

      <Tabs defaultValue="orders">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="orders">Órdenes</TabsTrigger>
          <TabsTrigger value="calendar">Calendario</TabsTrigger>
          <TabsTrigger value="workshops">Talleres</TabsTrigger>
          <TabsTrigger value="parts">Inventario de repuestos</TabsTrigger>
        </TabsList>

        <TabsContent value="orders">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Órdenes de mantenimiento</CardTitle>
                <CardDescription>Todas las órdenes abiertas y recientes</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4" /> Filtrar
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {maintenanceOrders.map((m) => (
                  <div
                    key={m.id}
                    className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4 rounded-lg border border-border/70 p-4 hover:bg-muted/30"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg shrink-0 ${
                          m.status === "completed"
                            ? "bg-success/10 text-success"
                            : m.status === "in-progress"
                              ? "bg-info/10 text-info"
                              : m.status === "pending-parts"
                                ? "bg-warning/10 text-warning"
                                : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <Wrench className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="text-sm font-semibold">{m.id}</span>
                          <Badge variant={PRIORITY_VARIANT[m.priority]} className="text-[10px]">
                            {PRIORITY_LABEL[m.priority]}
                          </Badge>
                          <Badge variant={STATUS_VARIANT[m.status]} className="text-[10px]">
                            {STATUS_LABEL[m.status]}
                          </Badge>
                          <Badge variant="outline" className="text-[10px]">{TYPE_LABEL[m.type] ?? m.type}</Badge>
                        </div>
                        <p className="text-sm font-medium">{m.vehicle}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{m.description}</p>
                        <div className="flex flex-wrap gap-3 mt-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Building className="h-3 w-3" /> {m.workshop}
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" /> {m.technician}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" /> {formatDate(m.scheduledDate)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-lg font-semibold">{formatCurrency(m.actualCost ?? m.estimatedCost)}</p>
                      <p className="text-xs text-muted-foreground">
                        {m.actualCost ? "Costo final" : "Estimado"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calendar">
          <Card>
            <CardHeader>
              <CardTitle>Calendario de mantenimiento · Mayo 2025</CardTitle>
              <CardDescription>Servicios programados en todos los talleres</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2 mb-2 text-xs font-medium text-muted-foreground text-center">
                {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].map((d) => (
                  <div key={d}>{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-2">
                {CALENDAR_DAYS.map((d, i) => (
                  <div
                    key={i}
                    className={`relative aspect-square rounded-lg border ${
                      d.day === "25"
                        ? "border-primary bg-primary/5"
                        : d.events > 0
                          ? "border-border/70 hover:bg-muted/30 cursor-pointer"
                          : "border-border/40"
                    } p-2 flex flex-col`}
                  >
                    <span className={`text-xs ${!d.day ? "text-muted-foreground/30" : ""}`}>
                      {d.day}
                    </span>
                    {d.events > 0 && (
                      <div className="mt-auto space-y-0.5">
                        <div className="text-[10px] bg-primary/10 text-primary rounded px-1 py-0.5 truncate">
                          {d.events} servicio{d.events > 1 ? "s" : ""}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workshops">
          <div className="grid gap-4 md:grid-cols-2">
            {WORKSHOPS.map((w) => (
              <Card key={w.name}>
                <CardHeader className="flex flex-row items-start justify-between pb-3">
                  <div>
                    <CardTitle className="text-base">{w.name}</CardTitle>
                    <CardDescription className="mt-1">
                      {w.technicians} técnicos · ⭐ {w.rating}
                    </CardDescription>
                  </div>
                  <Badge variant={w.busy / w.capacity > 0.8 ? "warning" : "success"}>
                    {w.busy}/{w.capacity} capacidad
                  </Badge>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div>
                      <p className="text-2xl font-semibold">{w.capacity}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Capacidad</p>
                    </div>
                    <div>
                      <p className="text-2xl font-semibold text-warning">{w.busy}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Activos</p>
                    </div>
                    <div>
                      <p className="text-2xl font-semibold text-success">{w.capacity - w.busy}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Disponibles</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-4">
                    Ver agenda
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="parts">
          <Card>
            <CardHeader>
              <CardTitle>Inventario de repuestos</CardTitle>
              <CardDescription>Niveles de stock y alertas de reposición</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  { name: "Pastillas de freno (delanteras)", stock: 124, min: 50, location: "Taller A" },
                  { name: "Aceite de motor 5W30", stock: 18, min: 30, location: "Taller A" },
                  { name: "Filtro de aceite", stock: 215, min: 80, location: "Central" },
                  { name: "Neumático 195/65 R15", stock: 47, min: 60, location: "Taller B" },
                  { name: "Amortiguador delantero", stock: 12, min: 8, location: "Taller C" },
                  { name: "Filtro de aire", stock: 156, min: 80, location: "Central" },
                ].map((p) => (
                  <div key={p.name} className="flex items-center gap-4 p-3 rounded-lg border border-border/70">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <Package className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{p.name}</p>
                      <p className="text-xs text-muted-foreground">{p.location}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">{p.stock} unidades</p>
                      <p className="text-xs text-muted-foreground">Mínimo: {p.min}</p>
                    </div>
                    <Badge
                      variant={p.stock < p.min ? "destructive" : p.stock < p.min * 1.5 ? "warning" : "success"}
                    >
                      {p.stock < p.min ? "Stock bajo" : p.stock < p.min * 1.5 ? "Reponer pronto" : "Disponible"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
