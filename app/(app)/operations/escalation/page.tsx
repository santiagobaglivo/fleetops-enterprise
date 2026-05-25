"use client";

import {
  Workflow,
  ArrowRight,
  AlertTriangle,
  Clock,
  CheckCircle2,
  User,
  Building,
  Crown,
  Plus,
  ChevronRight,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const ESCALATION_FLOW = [
  {
    level: 1,
    name: "Soporte de primera línea",
    role: "Agente de soporte",
    icon: User,
    color: "bg-info/10 text-info",
    sla: "4h",
    active: 12,
  },
  {
    level: 2,
    name: "Gerente de operaciones",
    role: "Revisión nivel medio",
    icon: Building,
    color: "bg-primary/10 text-primary",
    sla: "8h",
    active: 5,
  },
  {
    level: 3,
    name: "Operaciones senior",
    role: "Decisor senior",
    icon: User,
    color: "bg-warning/10 text-warning",
    sla: "12h",
    active: 2,
  },
  {
    level: 4,
    name: "Liderazgo ejecutivo",
    role: "Escalamiento nivel C",
    icon: Crown,
    color: "bg-destructive/10 text-destructive",
    sla: "24h",
    active: 1,
  },
];

const ACTIVE_ESCALATIONS = [
  {
    id: "ESC-2841",
    ticket: "TCK-4821",
    title: "Falla de frenos · FL-2841",
    currentLevel: 3,
    elapsed: "1h 24m",
    sla: "12h",
    status: "Investigando",
  },
  {
    id: "ESC-2840",
    ticket: "TCK-4818",
    title: "Seguro por vencer · FL-3344",
    currentLevel: 2,
    elapsed: "4h 12m",
    sla: "8h",
    status: "En espera",
  },
  {
    id: "ESC-2839",
    ticket: "TCK-4812",
    title: "Problema de cumplimiento de conductor",
    currentLevel: 4,
    elapsed: "8h 30m",
    sla: "24h",
    status: "Revisión ejecutiva",
  },
];

export default function EscalationPage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Escalamiento inteligente"
        description="Workflow visual de escalamiento de incidentes con ruteo inteligente y seguimiento de SLA."
        actions={
          <Button size="sm">
            <Plus className="h-4 w-4" /> Nueva regla de escalamiento
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Escalamientos activos" value="20" icon={Workflow} tone="primary" />
        <StatCard
          label="Resueltos (mes)"
          value="142"
          trend={{ value: 8.4 }}
          icon={CheckCircle2}
          tone="success"
          delay={0.05}
        />
        <StatCard
          label="Resolución promedio"
          value="6,8h"
          trend={{ value: -12, positive: true }}
          icon={Clock}
          tone="info"
          delay={0.1}
        />
        <StatCard
          label="Incumplimientos de SLA"
          value="2"
          subtext="Últimos 30 días"
          icon={AlertTriangle}
          tone="destructive"
          delay={0.15}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Workflow de escalamiento</CardTitle>
          <CardDescription>Camino de escalamiento por niveles con ventanas de SLA</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4 relative">
            {ESCALATION_FLOW.map((level, i) => (
              <div key={level.level} className="relative">
                <Card className="h-full">
                  <CardContent className="p-5 text-center space-y-3">
                    <div
                      className={`mx-auto flex h-12 w-12 items-center justify-center rounded-xl ${level.color}`}
                    >
                      <level.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        Nivel {level.level}
                      </p>
                      <p className="text-sm font-semibold mt-1">{level.name}</p>
                      <p className="text-xs text-muted-foreground">{level.role}</p>
                    </div>
                    <div className="flex items-center justify-center gap-3 pt-2 border-t border-border/70">
                      <div>
                        <p className="text-lg font-semibold">{level.active}</p>
                        <p className="text-[10px] text-muted-foreground">Activos</p>
                      </div>
                      <div>
                        <p className="text-lg font-semibold">{level.sla}</p>
                        <p className="text-[10px] text-muted-foreground">SLA</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                {i < ESCALATION_FLOW.length - 1 && (
                  <ChevronRight className="hidden md:block absolute top-1/2 -right-4 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Escalamientos activos</CardTitle>
          <CardDescription>Casos actualmente en pipeline de escalamiento</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {ACTIVE_ESCALATIONS.map((e) => (
              <div
                key={e.id}
                className="flex items-center gap-4 p-4 rounded-lg border border-border/70 hover:bg-muted/30"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10 text-warning">
                  <Workflow className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold">{e.id}</span>
                    <Badge variant="outline" className="text-[10px]">{e.ticket}</Badge>
                    <Badge variant="warning" className="text-[10px]">{e.status}</Badge>
                  </div>
                  <p className="text-sm font-medium">{e.title}</p>
                </div>
                <div className="flex items-center gap-6 text-xs">
                  <div>
                    <p className="text-muted-foreground">Nivel</p>
                    <p className="font-semibold">{e.currentLevel}/4</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Transcurrido</p>
                    <p className="font-semibold">{e.elapsed}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">SLA</p>
                    <p className="font-semibold">{e.sla}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Ver <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
