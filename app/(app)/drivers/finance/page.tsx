"use client";

import Link from "next/link";
import {
  Wallet,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Send,
  Calendar,
  Phone,
  Mail,
  MessageSquare,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DonutChart } from "@/components/charts/donut-chart";
import { AreaChart } from "@/components/charts/area-chart";
import { drivers } from "@/lib/mock/drivers";
import { payments } from "@/lib/mock/finance";
import { formatCurrency, formatDate, formatNumber } from "@/lib/utils";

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

const COLLECTION_STATUS_ES = [
  { name: "Pagado", value: 1184, color: "hsl(var(--success))" },
  { name: "Pendiente", value: 87, color: "hsl(var(--warning))" },
  { name: "Atrasado", value: 34, color: "hsl(var(--info))" },
  { name: "Vencido", value: 47, color: "hsl(var(--destructive))" },
];

const RECEIVABLES_TREND = Array.from({ length: 12 }, (_, i) => ({
  name: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"][i],
  paid: 1100 + Math.floor(Math.random() * 200),
  overdue: 30 + Math.floor(Math.random() * 25),
}));

export default function DriversFinancePage() {
  const overdueDrivers = drivers.filter((d) => d.overdue > 0);

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Gestión financiera de conductores"
        description="Cobranza, cuotas y morosidad por conductor."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4" /> Vista calendario
            </Button>
            <Button size="sm">
              <Send className="h-4 w-4" /> Recordatorio masivo
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Por cobrar"
          value="$187K"
          subtext={`${formatNumber(168)} conductores`}
          icon={Wallet}
          tone="primary"
        />
        <StatCard
          label="Cobrado (mes)"
          value="$1,18M"
          subtext="94,2% tasa de cobranza"
          trend={{ value: 3.4 }}
          icon={CheckCircle2}
          tone="success"
          delay={0.05}
        />
        <StatCard
          label="Vencido"
          value="$47K"
          subtext={`${overdueDrivers.length} conductores`}
          trend={{ value: 12, positive: false }}
          icon={AlertTriangle}
          tone="destructive"
          delay={0.1}
        />
        <StatCard
          label="Pagos atrasados"
          value="34"
          subtext="Promedio 4 días de atraso"
          trend={{ value: -8, positive: true }}
          icon={Clock}
          tone="warning"
          delay={0.15}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Tendencia de cobranza</CardTitle>
            <CardDescription>Flujo mensual · últimos 12 meses</CardDescription>
          </CardHeader>
          <CardContent>
            <AreaChart
              data={RECEIVABLES_TREND}
              series={[
                { key: "paid", color: "hsl(var(--success))", name: "Cobrado ($K)" },
                { key: "overdue", color: "hsl(var(--destructive))", name: "Vencido ($K)" },
              ]}
              height={290}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Estado de pagos</CardTitle>
            <CardDescription>Este mes</CardDescription>
          </CardHeader>
          <CardContent>
            <DonutChart data={COLLECTION_STATUS_ES} centerValue="94%" centerLabel="Pagado" />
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
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Pagos pendientes y vencidos</CardTitle>
            <CardDescription>Casos activos de cobranza</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            <Send className="h-4 w-4" /> Enviar recordatorios a todos
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pago</TableHead>
                <TableHead>Conductor</TableHead>
                <TableHead>Concepto</TableHead>
                <TableHead>Vencimiento</TableHead>
                <TableHead className="text-right">Monto</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acción</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((p) => {
                const driver = drivers.find((d) => d.id === p.driverId);
                return (
                  <TableRow key={p.id}>
                    <TableCell className="text-sm font-medium">{p.id}</TableCell>
                    <TableCell>
                      <Link href={`/drivers/${p.driverId}`} className="flex items-center gap-2">
                        <Avatar className="h-7 w-7">
                          <AvatarImage src={driver?.avatar} />
                          <AvatarFallback>{p.driver.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{p.driver}</p>
                          <p className="text-xs text-muted-foreground">{p.driverId}</p>
                        </div>
                      </Link>
                    </TableCell>
                    <TableCell className="text-sm">{p.type}</TableCell>
                    <TableCell className="text-sm">
                      {formatDate(p.dueDate)}
                      {p.daysOverdue && (
                        <p className="text-xs text-destructive">{p.daysOverdue}d de atraso</p>
                      )}
                    </TableCell>
                    <TableCell className="text-right text-sm font-semibold">
                      {formatCurrency(p.amount)}
                    </TableCell>
                    <TableCell>
                      <Badge variant={STATUS_VARIANT[p.status]}>
                        {STATUS_LABEL[p.status]}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        <Send className="h-3.5 w-3.5" />
                        Recordar
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
