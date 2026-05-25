"use client";

import {
  Receipt,
  Send,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Clock,
  Phone,
  Mail,
  MessageSquare,
  Filter,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AreaChart } from "@/components/charts/area-chart";
import { payments } from "@/lib/mock/finance";
import { drivers } from "@/lib/mock/drivers";
import { formatCurrency, formatDate } from "@/lib/utils";

const COLLECTION_TIMELINE = Array.from({ length: 30 }, (_, i) => ({
  name: `D${i + 1}`,
  collected: 40 + Math.floor(Math.random() * 25),
  pending: 8 + Math.floor(Math.random() * 12),
}));

const REMINDER_FLOW = [
  { day: 1, channel: "Email", message: "Recordatorio amigable" },
  { day: 3, channel: "Push", message: "Pago vence mañana" },
  { day: 5, channel: "SMS", message: "Pago vencido" },
  { day: 7, channel: "WhatsApp", message: "Cuenta en riesgo" },
  { day: 10, channel: "Llamada", message: "Contacto personal" },
];

const STATUS_LABEL: Record<string, string> = {
  paid: "Pagado",
  pending: "Pendiente",
  overdue: "Vencido",
  late: "Atrasado",
};

const STATUS_VARIANT: Record<string, "success" | "warning" | "destructive" | "info"> = {
  paid: "success",
  pending: "info",
  overdue: "destructive",
  late: "warning",
};

export default function CollectionsPage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Gestión de cobranzas"
        description="Recordatorios, estados de pago y timeline financiero."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4" /> Calendario
            </Button>
            <Button size="sm">
              <Send className="h-4 w-4" /> Ejecutar flujo de recordatorios
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Tasa de cobranza"
          value="94,2%"
          subtext="Objetivo: 95%"
          trend={{ value: 1.4 }}
          icon={Receipt}
          tone="success"
        />
        <StatCard
          label="Recordatorios enviados"
          value="487"
          subtext="Últimos 30 días"
          icon={Send}
          tone="primary"
          delay={0.05}
        />
        <StatCard
          label="Tasa de respuesta"
          value="68%"
          trend={{ value: 4.2 }}
          icon={CheckCircle2}
          tone="info"
          delay={0.1}
        />
        <StatCard
          label="Días promedio de cobro"
          value="3,8"
          subtext="Retraso de pago promedio"
          trend={{ value: -8, positive: true }}
          icon={Clock}
          tone="warning"
          delay={0.15}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Actividad de cobranza</CardTitle>
            <CardDescription>Flujo diario de 30 días</CardDescription>
          </CardHeader>
          <CardContent>
            <AreaChart
              data={COLLECTION_TIMELINE}
              series={[
                { key: "collected", color: "hsl(var(--success))", name: "Cobrado ($K)" },
                { key: "pending", color: "hsl(var(--warning))", name: "Pendiente ($K)" },
              ]}
              height={280}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Flujo automatizado de recordatorios</CardTitle>
            <CardDescription>Cascada multicanal</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative space-y-3 pl-6">
              <div className="absolute left-2 top-2 bottom-2 w-px bg-border" />
              {REMINDER_FLOW.map((r) => (
                <div key={r.day} className="relative">
                  <div className="absolute -left-[18px] top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary ring-4 ring-background">
                    <span className="text-[8px] font-bold text-white">{r.day}</span>
                  </div>
                  <div className="rounded-md border border-border/70 p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="muted" className="text-[10px]">{r.channel}</Badge>
                      <span className="text-[10px] text-muted-foreground">Día {r.day}</span>
                    </div>
                    <p className="text-xs font-medium mt-1">{r.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Pagos pendientes</CardTitle>
            <CardDescription>Casos activos de cobranza</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4" /> Filtrar
          </Button>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="mb-4">
              <TabsTrigger value="all">Todos ({payments.length})</TabsTrigger>
              <TabsTrigger value="overdue">Vencidos (3)</TabsTrigger>
              <TabsTrigger value="late">Atrasados (1)</TabsTrigger>
              <TabsTrigger value="pending">Pendientes (3)</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="space-y-2">
              {payments
                .filter((p) => p.status !== "paid")
                .map((p) => {
                  const driver = drivers.find((d) => d.id === p.driverId);
                  return (
                    <div
                      key={p.id}
                      className="flex items-center gap-4 p-3 rounded-lg border border-border/70 hover:bg-muted/30"
                    >
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={driver?.avatar} />
                        <AvatarFallback>{p.driver.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{p.driver}</p>
                        <p className="text-xs text-muted-foreground">
                          {p.id} · {p.type}
                          {p.daysOverdue && (
                            <span className="text-destructive font-medium ml-2">
                              · {p.daysOverdue}d de atraso
                            </span>
                          )}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold">{formatCurrency(p.amount)}</p>
                        <p className="text-xs text-muted-foreground">Vence {formatDate(p.dueDate)}</p>
                      </div>
                      <Badge variant={STATUS_VARIANT[p.status]}>
                        {STATUS_LABEL[p.status]}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon-sm">
                          <Mail className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon-sm">
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon-sm">
                          <Phone className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
