"use client";

import Link from "next/link";
import {
  UserCheck,
  AlertTriangle,
  DollarSign,
  Star,
  Plus,
  ArrowRight,
  Award,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { AreaChart } from "@/components/charts/area-chart";
import { DonutChart } from "@/components/charts/donut-chart";
import { Sparkline } from "@/components/charts/sparkline";
import { drivers, driverStats, driversByTier, driverScoreTrend } from "@/lib/mock/drivers";
import { formatCurrency, formatNumber } from "@/lib/utils";

export default function DriversDashboardPage() {
  const topPerformers = [...drivers].filter((d) => d.status === "active").sort((a, b) => b.score - a.score).slice(0, 6);
  const overdueDrivers = drivers.filter((d) => d.overdue > 0).slice(0, 5);

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Dashboard de conductores"
        description="Performance, salud financiera y engagement a través de tu base de conductores."
        actions={
          <>
            <Button variant="outline" size="sm" asChild>
              <Link href="/drivers/list">Ver todos</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/commercial/onboarding">
                <Plus className="h-4 w-4" /> Nuevo onboarding
              </Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Conductores activos"
          value={formatNumber(driverStats.active)}
          subtext={`de ${formatNumber(driverStats.total)} totales`}
          trend={{ value: 8.7 }}
          icon={UserCheck}
          tone="primary"
          sparkline={<Sparkline data={[1020, 1041, 1058, 1074, 1082, 1095, 1098]} color="hsl(var(--primary))" />}
        />
        <StatCard
          label="Score promedio"
          value={driverStats.avgScore}
          subtext="Objetivo > 75"
          trend={{ value: 2.4 }}
          icon={Star}
          tone="success"
          delay={0.05}
          sparkline={<Sparkline data={[78, 80, 82, 81, 83, 84, 84]} color="hsl(var(--success))" />}
        />
        <StatCard
          label="Pagos vencidos"
          value={driverStats.overdue}
          subtext="$47k recuperables"
          trend={{ value: 12.5 }}
          icon={AlertTriangle}
          tone="destructive"
          delay={0.1}
          sparkline={<Sparkline data={[38, 42, 39, 44, 47, 47, 47]} color="hsl(var(--destructive))" />}
        />
        <StatCard
          label="Pagos del mes"
          value={`$${(driverStats.totalPayouts / 1000000).toFixed(2)}M`}
          subtext="A conductores"
          trend={{ value: 6.2 }}
          icon={DollarSign}
          tone="info"
          delay={0.15}
          sparkline={<Sparkline data={[2.8, 3.0, 3.1, 3.2, 3.3, 3.4, 3.42]} color="hsl(var(--info))" />}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Tendencia de performance</CardTitle>
              <CardDescription>Comportamiento y satisfacción · 12 meses</CardDescription>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-primary" /> Comportamiento
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-info" /> Satisfacción
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <AreaChart
              data={driverScoreTrend}
              series={[
                { key: "score", color: "hsl(var(--primary))", name: "Comportamiento" },
                { key: "satisfaction", color: "hsl(var(--info))", name: "Satisfacción" },
              ]}
              height={290}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Conductores por nivel</CardTitle>
            <CardDescription>Distribución de fidelización</CardDescription>
          </CardHeader>
          <CardContent>
            <DonutChart
              data={driversByTier}
              centerValue={formatNumber(driverStats.active)}
              centerLabel="Activos"
              height={200}
            />
            <div className="mt-4 space-y-2">
              {driversByTier.map((t) => (
                <div key={t.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ background: t.color }} />
                    {t.name}
                  </div>
                  <span className="font-medium">{t.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-4 w-4 text-warning" />
                Mejores conductores
              </CardTitle>
              <CardDescription>Mayor score de comportamiento este mes</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/loyalty/rewards">
                Ranking <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topPerformers.map((d, i) => (
                <Link
                  key={d.id}
                  href={`/drivers/${d.id}`}
                  className="flex items-center gap-3 rounded-lg p-2 hover:bg-muted/30"
                >
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                      i === 0
                        ? "bg-warning/15 text-warning"
                        : i === 1
                          ? "bg-muted-foreground/15 text-foreground"
                          : i === 2
                            ? "bg-info/15 text-info"
                            : "bg-muted"
                    }`}
                  >
                    {i + 1}
                  </div>
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={d.avatar} />
                    <AvatarFallback>{d.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{d.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Progress value={d.score} className="h-1 flex-1" />
                      <span className="text-[10px] text-muted-foreground">{d.score}</span>
                    </div>
                  </div>
                  <Badge variant={d.tier === "Platinum" ? "default" : "muted"} className="text-[10px]">
                    {d.tier}
                  </Badge>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-destructive" />
                Conductores con pagos vencidos
              </CardTitle>
              <CardDescription>Requieren acción de cobranza</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/drivers/finance">
                Gestionar <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {overdueDrivers.map((d) => (
                <Link
                  key={d.id}
                  href={`/drivers/${d.id}`}
                  className="flex items-center gap-3 rounded-lg p-2 hover:bg-destructive/5 border border-transparent hover:border-destructive/20"
                >
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={d.avatar} />
                    <AvatarFallback>{d.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{d.name}</p>
                    <p className="text-xs text-muted-foreground">{d.id} · {d.city}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-destructive">
                      -{formatCurrency(d.overdue)}
                    </p>
                    <Badge variant="destructive" className="text-[10px]">Vencido</Badge>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
