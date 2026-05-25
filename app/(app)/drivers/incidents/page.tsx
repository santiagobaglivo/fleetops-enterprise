"use client";

import Link from "next/link";
import {
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Filter,
  Plus,
  MessageSquare,
  ArrowUpRight,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { drivers } from "@/lib/mock/drivers";
import { formatDate } from "@/lib/utils";

const INCIDENTS = [
  {
    id: "INC-9821",
    title: "Frenado brusco detectado",
    driverId: "DR-1015",
    severity: "warning",
    status: "open",
    category: "Comportamiento",
    description: "Múltiples eventos de frenado brusco en las últimas 24 h",
    date: "2025-05-25T10:14:00",
  },
  {
    id: "INC-9820",
    title: "Reclamo de cliente · Mala atención",
    driverId: "DR-1003",
    severity: "high",
    status: "investigating",
    category: "Atención al cliente",
    description: "Cliente calificó el viaje con 1 estrella y descripción del reclamo",
    date: "2025-05-24T18:30:00",
  },
  {
    id: "INC-9819",
    title: "Exceso de velocidad · Av. Libertador",
    driverId: "DR-1007",
    severity: "high",
    status: "open",
    category: "Infracción de tránsito",
    description: "92 km/h en zona de 60 km/h detectado por telemetría",
    date: "2025-05-24T14:22:00",
  },
  {
    id: "INC-9818",
    title: "Reporte de daño en vehículo",
    driverId: "DR-1012",
    severity: "critical",
    status: "escalated",
    category: "Daño al vehículo",
    description: "Rayón menor en paragolpes trasero, requiere inspección",
    date: "2025-05-23T11:00:00",
  },
  {
    id: "INC-9817",
    title: "Aviso de documento por vencer",
    driverId: "DR-1008",
    severity: "medium",
    status: "open",
    category: "Cumplimiento",
    description: "La licencia de conducir vence en 15 días",
    date: "2025-05-22T09:00:00",
  },
  {
    id: "INC-9816",
    title: "Disputa de pago resuelta",
    driverId: "DR-1019",
    severity: "medium",
    status: "resolved",
    category: "Finanzas",
    description: "Disputa sobre ciclo de facturación resuelta a favor del conductor",
    date: "2025-05-21T16:30:00",
  },
];

const SEVERITY_LABEL: Record<string, string> = {
  critical: "Crítica",
  high: "Alta",
  medium: "Media",
  warning: "Aviso",
  low: "Baja",
};

const SEVERITY_VARIANT: Record<string, "destructive" | "warning" | "info" | "muted"> = {
  critical: "destructive",
  high: "destructive",
  medium: "warning",
  warning: "warning",
  low: "info",
};

const STATUS_LABEL: Record<string, string> = {
  escalated: "Escalada",
  investigating: "Investigando",
  open: "Abierta",
  resolved: "Resuelta",
  closed: "Cerrada",
};

const STATUS_VARIANT: Record<string, "destructive" | "warning" | "success" | "info" | "muted"> = {
  escalated: "destructive",
  investigating: "warning",
  open: "info",
  resolved: "success",
  closed: "muted",
};

export default function DriverIncidentsPage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Incidencias de conductores"
        description="Gestión de tickets, sanciones, reclamos y cumplimiento."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4" /> Filtrar
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4" /> Nueva incidencia
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Incidencias abiertas"
          value="14"
          subtext="3 críticas"
          icon={ShieldAlert}
          tone="primary"
        />
        <StatCard
          label="Resueltas (mes)"
          value="89"
          subtext="vs 76 el mes pasado"
          trend={{ value: 17 }}
          icon={CheckCircle2}
          tone="success"
          delay={0.05}
        />
        <StatCard
          label="Resolución promedio"
          value="6,4h"
          trend={{ value: -12, positive: true }}
          icon={Clock}
          tone="info"
          delay={0.1}
        />
        <StatCard
          label="Escaladas"
          value="3"
          subtext="Esperando management"
          icon={AlertTriangle}
          tone="destructive"
          delay={0.15}
        />
      </div>

      <Tabs defaultValue="all">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="all">Todas</TabsTrigger>
          <TabsTrigger value="critical">Críticas (3)</TabsTrigger>
          <TabsTrigger value="open">Abiertas (8)</TabsTrigger>
          <TabsTrigger value="resolved">Resueltas</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-3">
          {INCIDENTS.map((inc) => {
            const driver = drivers.find((d) => d.id === inc.driverId);
            return (
              <Card key={inc.id} className="hover:shadow-elevated transition-shadow cursor-pointer">
                <CardContent className="p-4 flex items-center gap-4">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-lg shrink-0 ${
                      inc.severity === "critical" || inc.severity === "high"
                        ? "bg-destructive/10 text-destructive"
                        : inc.severity === "medium" || inc.severity === "warning"
                          ? "bg-warning/10 text-warning"
                          : "bg-info/10 text-info"
                    }`}
                  >
                    <ShieldAlert className="h-5 w-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="text-sm font-semibold">{inc.id}</span>
                      <Badge variant={SEVERITY_VARIANT[inc.severity]} className="text-[10px]">
                        {SEVERITY_LABEL[inc.severity]}
                      </Badge>
                      <Badge variant={STATUS_VARIANT[inc.status]} className="text-[10px]">
                        {STATUS_LABEL[inc.status]}
                      </Badge>
                      <Badge variant="outline" className="text-[10px]">{inc.category}</Badge>
                    </div>
                    <p className="text-sm font-medium">{inc.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{inc.description}</p>
                  </div>

                  {driver && (
                    <Link href={`/drivers/${driver.id}`} className="flex items-center gap-2 shrink-0">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={driver.avatar} />
                        <AvatarFallback>{driver.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="text-right hidden md:block">
                        <p className="text-xs font-medium">{driver.name}</p>
                        <p className="text-[10px] text-muted-foreground">{driver.id}</p>
                      </div>
                    </Link>
                  )}

                  <div className="text-right shrink-0 hidden md:block">
                    <p className="text-xs text-muted-foreground">{formatDate(inc.date)}</p>
                  </div>

                  <Button variant="outline" size="sm" className="shrink-0">
                    <MessageSquare className="h-3.5 w-3.5" />
                    Abrir
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </TabsContent>

        <TabsContent value="critical" className="space-y-3">
          {INCIDENTS.filter((i) => i.severity === "critical" || i.severity === "high").map((inc) => (
            <Card key={inc.id} className="border-destructive/30 bg-destructive/5">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{inc.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{inc.description}</p>
                </div>
                <Button variant="destructive" size="sm">
                  Tomar acción <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="open" />
        <TabsContent value="resolved" />
      </Tabs>
    </div>
  );
}
