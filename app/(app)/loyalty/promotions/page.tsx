"use client";

import {
  Gift,
  TrendingUp,
  Users,
  Plus,
  Calendar,
  DollarSign,
  Eye,
  Edit,
  Copy,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { formatCurrency, formatDate } from "@/lib/utils";

const PROMOTIONS_ES = [
  {
    id: "PRO-001",
    name: "Campaña Bono de Verano",
    description: "Puntos dobles en viajes de fin de semana hasta junio",
    status: "active",
    participants: 487,
    redemptionRate: 64,
    budget: 25000,
    spent: 14200,
    startDate: "2025-05-15",
    endDate: "2025-06-30",
  },
  {
    id: "PRO-002",
    name: "Excelencia en mantenimiento",
    description: "20% de descuento en el próximo servicio para conductores top",
    status: "active",
    participants: 218,
    redemptionRate: 78,
    budget: 18000,
    spent: 11400,
    startDate: "2025-05-01",
    endDate: "2025-05-31",
  },
  {
    id: "PRO-003",
    name: "Referí un conductor",
    description: "$200 de bono por cada referido exitoso",
    status: "active",
    participants: 89,
    redemptionRate: 42,
    budget: 30000,
    spent: 8400,
    startDate: "2025-04-01",
    endDate: "2025-12-31",
  },
  {
    id: "PRO-004",
    name: "Campeón de seguridad invernal",
    description: "Ganá una insignia especial + 5.000 puntos bonus",
    status: "scheduled",
    participants: 0,
    redemptionRate: 0,
    budget: 15000,
    spent: 0,
    startDate: "2025-06-15",
    endDate: "2025-08-15",
  },
];

const STATUS_LABEL: Record<string, string> = {
  active: "Activa",
  scheduled: "Programada",
  completed: "Completada",
  draft: "Borrador",
};

const STATUS_VARIANT: Record<string, "success" | "info" | "muted"> = {
  active: "success",
  scheduled: "info",
  completed: "muted",
  draft: "muted",
};

export default function PromotionsPage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Promociones e incentivos"
        description="Campañas de engagement, beneficios exclusivos, cupones e incentivos para conductores."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Copy className="h-4 w-4" /> Duplicar
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4" /> Nueva campaña
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Promociones activas"
          value="3"
          subtext="794 participantes activos"
          icon={Gift}
          tone="primary"
        />
        <StatCard
          label="Alcance total"
          value="1.194"
          subtext="en todas las campañas"
          trend={{ value: 12.4 }}
          icon={Users}
          tone="info"
          delay={0.05}
        />
        <StatCard
          label="Tasa de canje"
          value="61%"
          trend={{ value: 8.2 }}
          icon={TrendingUp}
          tone="success"
          delay={0.1}
        />
        <StatCard
          label="Gasto total"
          value="$34K"
          subtext="de $88K presupuestados"
          icon={DollarSign}
          tone="warning"
          delay={0.15}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {PROMOTIONS_ES.map((p) => {
          const budgetUsed = (p.spent / p.budget) * 100;
          return (
            <Card key={p.id} className="overflow-hidden hover:shadow-elevated transition-shadow">
              <div className="h-2 bg-gradient-to-r from-primary via-info to-success" />
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <CardTitle>{p.name}</CardTitle>
                    <CardDescription className="mt-1">{p.description}</CardDescription>
                  </div>
                  <Badge variant={STATUS_VARIANT[p.status]}>
                    {STATUS_LABEL[p.status]}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Participantes</p>
                    <p className="text-xl font-semibold mt-1">{p.participants}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Canje</p>
                    <p className="text-xl font-semibold mt-1">{p.redemptionRate}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Gastado</p>
                    <p className="text-xl font-semibold mt-1">
                      {formatCurrency(p.spent)}
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-muted-foreground">Uso de presupuesto</span>
                    <span className="font-medium">
                      {budgetUsed.toFixed(0)}% de {formatCurrency(p.budget)}
                    </span>
                  </div>
                  <Progress value={budgetUsed} className="h-2" />
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/70">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {formatDate(p.startDate)} → {formatDate(p.endDate)}
                  </span>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon-sm">
                      <Eye className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="ghost" size="icon-sm">
                      <Edit className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
