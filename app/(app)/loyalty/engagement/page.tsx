"use client";

import {
  MessageCircle,
  Send,
  TrendingUp,
  Heart,
  Bell,
  Sparkles,
  Plus,
  Award,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AreaChart } from "@/components/charts/area-chart";

const ENGAGEMENT_TREND = Array.from({ length: 30 }, (_, i) => ({
  name: `D${i + 1}`,
  engagement: 60 + Math.floor(Math.sin(i / 4) * 15 + Math.random() * 18),
  messages: 40 + Math.floor(Math.cos(i / 3) * 12 + Math.random() * 15),
}));

const MESSAGE_TEMPLATES = [
  {
    title: "Mensaje de bienvenida",
    description: "Secuencia de onboarding de la primera semana",
    sent: 67,
    openRate: 92,
    icon: Heart,
    color: "text-destructive",
    bg: "bg-destructive/10",
  },
  {
    title: "Hito de performance",
    description: "Felicitación automática por hitos alcanzados",
    sent: 124,
    openRate: 88,
    icon: Award,
    color: "text-warning",
    bg: "bg-warning/10",
  },
  {
    title: "Aviso de recompensa",
    description: "Notificación automática de recompensas disponibles",
    sent: 487,
    openRate: 84,
    icon: Sparkles,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    title: "Tips semanales",
    description: "Contenido educativo y consejos",
    sent: 1284,
    openRate: 64,
    icon: MessageCircle,
    color: "text-info",
    bg: "bg-info/10",
  },
];

const RECENT_RECOGNITIONS = [
  {
    text: "alcanzó el hito de 1.000 viajes",
    target: "Marcus Chen",
    time: "Hace 12 min",
  },
  {
    text: "fue promovido a nivel Platinum",
    target: "Aisha Patel",
    time: "Hace 2 h",
  },
  {
    text: "logró 50 viajes con 5 estrellas seguidas",
    target: "Diego Fernández",
    time: "Hace 4 h",
  },
  {
    text: "celebra 2 años de aniversario",
    target: "Sophia Müller",
    time: "Hace 1 día",
  },
  {
    text: "completó todos los cursos avanzados",
    target: "Liam O'Connor",
    time: "Hace 2 días",
  },
];

export default function EngagementPage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Centro de engagement"
        description="Comunicación con conductores, reconocimientos y automatización de engagement."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Bell className="h-4 w-4" /> Plantillas
            </Button>
            <Button size="sm">
              <Send className="h-4 w-4" /> Enviar mensaje
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Tasa de engagement"
          value="78,4%"
          trend={{ value: 4.2 }}
          icon={Heart}
          tone="destructive"
        />
        <StatCard
          label="Mensajes enviados (mes)"
          value="4,2K"
          subtext="Promedio 3,3 por conductor"
          icon={Send}
          tone="primary"
          delay={0.05}
        />
        <StatCard
          label="Tasa de apertura"
          value="82%"
          trend={{ value: 6.1 }}
          icon={TrendingUp}
          tone="success"
          delay={0.1}
        />
        <StatCard
          label="Conversaciones activas"
          value="124"
          subtext="34 requieren respuesta"
          icon={MessageCircle}
          tone="info"
          delay={0.15}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Tendencia de engagement</CardTitle>
            <CardDescription>Interacción con conductores · últimos 30 días</CardDescription>
          </CardHeader>
          <CardContent>
            <AreaChart
              data={ENGAGEMENT_TREND}
              series={[
                { key: "engagement", color: "hsl(var(--destructive))", name: "Engagement %" },
                { key: "messages", color: "hsl(var(--primary))", name: "Mensajes" },
              ]}
              height={290}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Reconocimientos recientes</CardTitle>
            <CardDescription>Logros celebrados automáticamente</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {RECENT_RECOGNITIONS.map((r, i) => (
              <div key={i} className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/30">
                <Avatar className="h-9 w-9">
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${r.target}`} />
                  <AvatarFallback>{r.target.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm">
                    <span className="font-medium">{r.target}</span>{" "}
                    <span className="text-muted-foreground">{r.text}</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{r.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Flujos automatizados de comunicación</CardTitle>
            <CardDescription>Triggers inteligentes para comunicación con conductores</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            <Plus className="h-4 w-4" /> Crear flujo
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2">
            {MESSAGE_TEMPLATES.map((m, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-4 rounded-lg border border-border/70 hover:bg-muted/30 cursor-pointer"
              >
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${m.bg}`}>
                  <m.icon className={`h-5 w-5 ${m.color}`} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{m.title}</p>
                  <p className="text-xs text-muted-foreground">{m.description}</p>
                  <div className="flex items-center gap-3 mt-1.5 text-xs">
                    <span className="text-muted-foreground">
                      <span className="font-medium text-foreground">{m.sent}</span> enviados
                    </span>
                    <span className="text-success font-medium">{m.openRate}% tasa de apertura</span>
                  </div>
                </div>
                <Badge variant="success">Activo</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
