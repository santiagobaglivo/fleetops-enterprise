"use client";

import * as React from "react";
import {
  History,
  Filter,
  Download,
  Search,
  AlertTriangle,
  CheckCircle2,
  Shield,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { auditLog } from "@/lib/mock/admin";
import { formatRelative, formatDate } from "@/lib/utils";

const SEVERITY_LABEL: Record<string, string> = {
  info: "Info",
  warning: "Aviso",
  critical: "Crítico",
};

const SEVERITY_VARIANT: Record<string, "info" | "warning" | "destructive"> = {
  info: "info",
  warning: "warning",
  critical: "destructive",
};

const ACTION_TRANSLATIONS: Record<string, string> = {
  "Updated permissions": "Actualizó permisos",
  "Created vehicle record": "Creó registro de vehículo",
  "Approved payment": "Aprobó pago",
  "Auto-escalated critical ticket": "Escaló automáticamente ticket crítico",
  "Sent communication": "Envió comunicación",
  "Exported financial report": "Exportó reporte financiero",
  "Closed maintenance order": "Cerró orden de mantenimiento",
  "Suspended driver account": "Suspendió cuenta de conductor",
};

const RESOURCE_TRANSLATIONS: Record<string, string> = {
  "Role · Operations": "Rol · Operaciones",
  "Vehicle · FL-3001": "Vehículo · FL-3001",
  "Payment · PAY-7824": "Pago · PAY-7824",
  "Ticket · TCK-4821": "Ticket · TCK-4821",
  "Campaign · Summer Bonus": "Campaña · Bono de Verano",
  "Report · Q2-2025-Finance": "Reporte · Q2-2025-Finanzas",
  "Order · MO-2846": "Orden · MO-2846",
  "Driver · DR-1023": "Conductor · DR-1023",
};

export default function AuditPage() {
  const [search, setSearch] = React.useState("");
  const filtered = auditLog.filter(
    (a) =>
      !search ||
      a.user.toLowerCase().includes(search.toLowerCase()) ||
      a.action.toLowerCase().includes(search.toLowerCase()) ||
      a.resource.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Registro de auditoría"
        description="Registro completo de actividades del sistema, acciones administrativas y eventos de seguridad."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4" /> Filtrar
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4" /> Exportar
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Eventos (24h)" value="487" icon={History} tone="primary" />
        <StatCard
          label="Eventos críticos"
          value="3"
          subtext="Todos resueltos"
          icon={AlertTriangle}
          tone="destructive"
          delay={0.05}
        />
        <StatCard
          label="Cumplimiento"
          value="100%"
          subtext="Sin incidentes"
          icon={Shield}
          tone="success"
          delay={0.1}
        />
        <StatCard
          label="Salud del sistema"
          value="99,98%"
          subtext="Uptime 30 días"
          icon={CheckCircle2}
          tone="info"
          delay={0.15}
        />
      </div>

      <Card>
        <div className="flex items-center gap-2 p-3 border-b border-border/70">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por usuario, acción o recurso..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-9"
            />
          </div>
        </div>

        <div className="divide-y divide-border/70">
          {filtered.map((a) => (
            <div key={a.id} className="grid grid-cols-12 gap-3 items-center p-4 hover:bg-muted/30 transition-colors">
              <div className="col-span-3 flex items-center gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={a.userAvatar} />
                  <AvatarFallback>{a.user.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{a.user === "System" ? "Sistema" : a.user}</p>
                  <p className="text-xs text-muted-foreground font-mono">{a.ip}</p>
                </div>
              </div>
              <div className="col-span-4">
                <p className="text-sm">
                  <span className="text-muted-foreground">
                    {ACTION_TRANSLATIONS[a.action] ?? a.action}
                  </span>
                </p>
                <p className="text-xs font-mono text-muted-foreground">
                  {RESOURCE_TRANSLATIONS[a.resource] ?? a.resource}
                </p>
              </div>
              <div className="col-span-2">
                <Badge variant={SEVERITY_VARIANT[a.severity]}>
                  {SEVERITY_LABEL[a.severity]}
                </Badge>
              </div>
              <div className="col-span-2 text-xs text-muted-foreground">
                <p>{formatRelative(a.timestamp)}</p>
                <p className="font-mono">{formatDate(a.timestamp, { hour: "2-digit", minute: "2-digit" })}</p>
              </div>
              <div className="col-span-1 text-right">
                <span className="text-[10px] font-mono text-muted-foreground">{a.id}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
