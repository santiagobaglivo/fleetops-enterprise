"use client";

import {
  Megaphone,
  Send,
  Users,
  TrendingUp,
  Plus,
  Filter,
  Mail,
  MessageSquare,
  Bell,
  Smartphone,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { campaigns } from "@/lib/mock/commercial";
import { formatDate, formatNumber } from "@/lib/utils";

const CHANNEL_ICONS: Record<string, any> = {
  Email: Mail,
  SMS: MessageSquare,
  Push: Bell,
  WhatsApp: Smartphone,
  Multi: Megaphone,
};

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

export default function CommunicationsPage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Centro de comunicaciones"
        description="Comunicación institucional · campañas, notificaciones y anuncios."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4" /> Filtrar
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4" /> Nueva campaña
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Campañas activas"
          value="3"
          subtext="2 programadas"
          icon={Megaphone}
          tone="primary"
        />
        <StatCard
          label="Alcance total"
          value="2.468"
          subtext="entre todos los canales"
          trend={{ value: 18.4 }}
          icon={Users}
          tone="info"
          delay={0.05}
        />
        <StatCard
          label="Tasa de apertura"
          value="82%"
          trend={{ value: 6.1 }}
          icon={Send}
          tone="success"
          delay={0.1}
        />
        <StatCard
          label="Tasa de clic"
          value="42%"
          trend={{ value: 4.8 }}
          icon={TrendingUp}
          tone="warning"
          delay={0.15}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-4">
        {[
          { channel: "Email", value: 4218, color: "bg-info/10 text-info", icon: Mail, rate: 64 },
          { channel: "SMS", value: 1842, color: "bg-warning/10 text-warning", icon: MessageSquare, rate: 89 },
          { channel: "Push", value: 3421, color: "bg-primary/10 text-primary", icon: Bell, rate: 78 },
          { channel: "WhatsApp", value: 1218, color: "bg-success/10 text-success", icon: Smartphone, rate: 92 },
        ].map((c) => (
          <Card key={c.channel}>
            <CardContent className="p-5">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg mb-3 ${c.color}`}>
                <c.icon className="h-5 w-5" />
              </div>
              <p className="text-xs text-muted-foreground">{c.channel} entregados</p>
              <p className="text-2xl font-semibold mt-1">{formatNumber(c.value)}</p>
              <Progress value={c.rate} className="h-1 mt-3" />
              <p className="text-xs text-muted-foreground mt-1">{c.rate}% tasa de apertura</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Performance de campañas</CardTitle>
          <CardDescription>Todas las campañas ordenadas por estado</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Campaña</TableHead>
                <TableHead>Canal</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Audiencia</TableHead>
                <TableHead>Alcance</TableHead>
                <TableHead>Apertura</TableHead>
                <TableHead>Clic</TableHead>
                <TableHead>Inicio</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaigns.map((c) => {
                const Icon = CHANNEL_ICONS[c.channel] ?? Megaphone;
                return (
                  <TableRow key={c.id} className="cursor-pointer">
                    <TableCell>
                      <div>
                        <p className="text-sm font-medium">{c.name}</p>
                        <p className="text-xs text-muted-foreground">{c.id}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="gap-1.5">
                        <Icon className="h-3 w-3" />
                        {c.channel}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={STATUS_VARIANT[c.status]}>
                        {STATUS_LABEL[c.status]}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">{formatNumber(c.audience)}</TableCell>
                    <TableCell className="text-sm">{formatNumber(c.reach)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={c.openRate} className="h-1 w-16" />
                        <span className="text-xs">{c.openRate}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={c.clickRate} className="h-1 w-16" indicatorClassName="bg-info" />
                        <span className="text-xs">{c.clickRate}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatDate(c.startDate)}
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
