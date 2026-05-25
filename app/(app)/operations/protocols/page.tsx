"use client";

import {
  ListChecks,
  Plus,
  Play,
  Settings,
  Zap,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { formatRelative } from "@/lib/utils";

const PROTOCOLS_ES = [
  {
    id: "PRT-001",
    name: "Pre-inspección del vehículo",
    description: "Checklist diario que el conductor completa antes de operar.",
    steps: 12,
    active: true,
    category: "Seguridad",
    triggers: 218,
    lastRun: "2025-05-25T07:00:00",
  },
  {
    id: "PRT-002",
    name: "Escalamiento de alertas críticas",
    description: "Auto-escalado de alertas críticas al equipo de operaciones en 15 min.",
    steps: 6,
    active: true,
    category: "Operaciones",
    triggers: 47,
    lastRun: "2025-05-25T08:14:00",
  },
  {
    id: "PRT-003",
    name: "Onboarding de conductores",
    description: "Alta end-to-end de conductores con KYC y validación documental.",
    steps: 18,
    active: true,
    category: "Onboarding",
    triggers: 67,
    lastRun: "2025-05-24T16:30:00",
  },
  {
    id: "PRT-004",
    name: "Ciclo mensual de mantenimiento",
    description: "Auto-programación de mantenimiento preventivo según kilometraje.",
    steps: 9,
    active: true,
    category: "Mantenimiento",
    triggers: 89,
    lastRun: "2025-05-24T09:00:00",
  },
  {
    id: "PRT-005",
    name: "Workflow de recordatorio de pagos",
    description: "Recordatorios multicanal 7, 3 y 1 día antes del vencimiento.",
    steps: 7,
    active: true,
    category: "Finanzas",
    triggers: 342,
    lastRun: "2025-05-25T06:00:00",
  },
  {
    id: "PRT-006",
    name: "Protocolo de respuesta ante accidentes",
    description: "Workflow coordinado para reporte de accidentes y seguros.",
    steps: 14,
    active: true,
    category: "Seguridad",
    triggers: 8,
    lastRun: "2025-05-20T14:22:00",
  },
];

export default function ProtocolsPage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Protocolos digitales"
        description="Workflows automatizados, checklists y procedimientos operativos estándar."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4" /> Configurar
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4" /> Nuevo protocolo
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Protocolos activos" value="14" subtext="2 agregados este mes" icon={ListChecks} tone="primary" />
        <StatCard
          label="Ejecuciones (mes)"
          value="2.418"
          trend={{ value: 24 }}
          icon={Zap}
          tone="warning"
          delay={0.05}
        />
        <StatCard
          label="Tasa de éxito"
          value="98,4%"
          trend={{ value: 1.2 }}
          icon={CheckCircle2}
          tone="success"
          delay={0.1}
        />
        <StatCard
          label="Tiempo promedio"
          value="3,2s"
          trend={{ value: -14, positive: true }}
          icon={Clock}
          tone="info"
          delay={0.15}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {PROTOCOLS_ES.map((p) => (
          <Card key={p.id} className="hover:shadow-elevated transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
                    <Zap className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{p.name}</CardTitle>
                    <CardDescription className="mt-1">{p.description}</CardDescription>
                  </div>
                </div>
                <Switch defaultChecked={p.active} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3 text-center mb-4">
                <div>
                  <p className="text-xl font-semibold">{p.steps}</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Pasos</p>
                </div>
                <div>
                  <p className="text-xl font-semibold text-primary">{p.triggers}</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Ejecuciones (mes)</p>
                </div>
                <div>
                  <Badge variant="outline">{p.category}</Badge>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-border/70">
                <span className="text-xs text-muted-foreground">
                  Última ejecución: {formatRelative(p.lastRun)}
                </span>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm">
                    <Play className="h-3.5 w-3.5" /> Ejecutar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
