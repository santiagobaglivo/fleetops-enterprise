"use client";

import {
  Award,
  Gift,
  TrendingUp,
  Users,
  Sparkles,
  Plus,
  Crown,
  Star,
  ChevronUp,
  ChevronDown,
  Minus,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { loyaltyStats, leaderboard, tierDistribution } from "@/lib/mock/loyalty";
import { DonutChart } from "@/components/charts/donut-chart";
import { formatNumber } from "@/lib/utils";

const REWARDS_ES = [
  { id: "RWD-001", name: "Crédito de combustible · $50", points: 2500, category: "Combustible", redeemed: 412, image: "⛽" },
  { id: "RWD-002", name: "Servicio de mantenimiento gratis", points: 8000, category: "Servicio", redeemed: 89, image: "🔧" },
  { id: "RWD-003", name: "Upgrade de vehículo · 1 mes", points: 15000, category: "Premium", redeemed: 23, image: "🚗" },
  { id: "RWD-004", name: "Descuento en seguro · 20%", points: 5000, category: "Seguro", redeemed: 187, image: "🛡️" },
  { id: "RWD-005", name: "Bono día libre", points: 3500, category: "Lifestyle", redeemed: 234, image: "🎯" },
  { id: "RWD-006", name: "Curso de capacitación premium", points: 4500, category: "Educación", redeemed: 67, image: "🎓" },
];

export default function RewardsPage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Recompensas y fidelización"
        description="Programa de fidelización de conductores · puntos, niveles, recompensas y reconocimientos."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Sparkles className="h-4 w-4" /> Sugerencias IA
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4" /> Nueva recompensa
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Miembros totales"
          value={formatNumber(loyaltyStats.totalMembers)}
          trend={{ value: 8.7 }}
          icon={Users}
          tone="primary"
        />
        <StatCard
          label="Puntos emitidos (mes)"
          value={`${(loyaltyStats.pointsIssuedMonth / 1000).toFixed(0)}K`}
          trend={{ value: 14.2 }}
          icon={Award}
          tone="warning"
          delay={0.05}
        />
        <StatCard
          label="Puntos canjeados"
          value={`${(loyaltyStats.pointsRedeemed / 1000).toFixed(0)}K`}
          subtext="45% tasa de canje"
          trend={{ value: 6.8 }}
          icon={Gift}
          tone="info"
          delay={0.1}
        />
        <StatCard
          label="Tasa de engagement"
          value={`${loyaltyStats.engagementRate}%`}
          subtext="Promedio del rubro: 52%"
          trend={{ value: 4.2 }}
          icon={TrendingUp}
          tone="success"
          delay={0.15}
        />
      </div>

      <Tabs defaultValue="rewards">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="rewards">Catálogo</TabsTrigger>
          <TabsTrigger value="leaderboard">Ranking</TabsTrigger>
          <TabsTrigger value="tiers">Niveles</TabsTrigger>
        </TabsList>

        <TabsContent value="rewards">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {REWARDS_ES.map((r) => (
              <Card key={r.id} className="overflow-hidden group hover:shadow-elevated transition-shadow cursor-pointer">
                <div className="relative h-32 bg-gradient-to-br from-primary/15 via-info/10 to-warning/15 flex items-center justify-center">
                  <span className="text-6xl group-hover:scale-110 transition-transform">{r.image}</span>
                  <Badge variant="success" className="absolute top-3 right-3">Disponible</Badge>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="muted" className="text-[10px]">{r.category}</Badge>
                    <div className="flex items-center gap-1 text-warning">
                      <Award className="h-3.5 w-3.5" />
                      <span className="text-sm font-semibold">{formatNumber(r.points)}</span>
                    </div>
                  </div>
                  <h3 className="text-sm font-semibold mb-1">{r.name}</h3>
                  <p className="text-xs text-muted-foreground">{r.redeemed} canjes</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="leaderboard">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Crown className="h-4 w-4 text-warning" />
                Ranking de conductores
              </CardTitle>
              <CardDescription>Por puntos totales · este trimestre</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {leaderboard.map((l, i) => (
                  <div
                    key={l.rank}
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                      i < 3
                        ? "bg-gradient-to-r from-warning/5 via-transparent to-transparent border border-warning/20"
                        : "border border-border/70"
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${
                        i === 0
                          ? "bg-warning text-warning-foreground"
                          : i === 1
                            ? "bg-muted-foreground/20 text-foreground"
                            : i === 2
                              ? "bg-info/20 text-info"
                              : "bg-muted text-foreground"
                      }`}
                    >
                      {l.rank}
                    </div>
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${l.driver}`} />
                      <AvatarFallback>{l.driver.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{l.driver}</p>
                      <Badge variant={l.tier === "Platinum" ? "default" : "muted"} className="text-[10px] mt-0.5">
                        {l.tier}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold flex items-center gap-1 justify-end">
                        <Award className="h-3.5 w-3.5 text-warning" />
                        {formatNumber(l.points)}
                      </p>
                      <p
                        className={`text-xs flex items-center gap-0.5 justify-end ${
                          l.change > 0
                            ? "text-success"
                            : l.change < 0
                              ? "text-destructive"
                              : "text-muted-foreground"
                        }`}
                      >
                        {l.change > 0 ? (
                          <ChevronUp className="h-3 w-3" />
                        ) : l.change < 0 ? (
                          <ChevronDown className="h-3 w-3" />
                        ) : (
                          <Minus className="h-3 w-3" />
                        )}
                        {Math.abs(l.change)} posiciones
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tiers">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Distribución por nivel</CardTitle>
                <CardDescription>Conductores activos según nivel</CardDescription>
              </CardHeader>
              <CardContent>
                <DonutChart data={tierDistribution} centerValue="1.284" centerLabel="Miembros" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Beneficios por nivel</CardTitle>
                <CardDescription>Recompensas según nivel de membresía</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { tier: "Platinum", threshold: "10.000+", color: "bg-primary/15 text-primary", benefits: 12 },
                  { tier: "Gold", threshold: "5.000 – 10K", color: "bg-warning/15 text-warning", benefits: 8 },
                  { tier: "Silver", threshold: "2.500 – 5K", color: "bg-info/15 text-info", benefits: 5 },
                  { tier: "Bronze", threshold: "0 – 2,5K", color: "bg-muted text-foreground", benefits: 3 },
                ].map((t) => (
                  <div key={t.tier} className="flex items-center gap-3 p-3 rounded-lg border border-border/70">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${t.color}`}>
                      <Star className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{t.tier}</p>
                      <p className="text-xs text-muted-foreground">{t.threshold} pts</p>
                    </div>
                    <Badge variant="muted">{t.benefits} beneficios</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
