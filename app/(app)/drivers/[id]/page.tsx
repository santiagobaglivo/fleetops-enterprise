"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Star,
  TrendingUp,
  Wallet,
  Award,
  CheckCircle2,
  AlertTriangle,
  FileText,
  MessageSquare,
  Truck,
  Edit,
  Share2,
  ShieldCheck,
  GraduationCap,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { AreaChart } from "@/components/charts/area-chart";
import { RadialGauge } from "@/components/charts/radial";
import { drivers } from "@/lib/mock/drivers";
import { formatCurrency, formatNumber, formatDate } from "@/lib/utils";

const EARNINGS_HISTORY = Array.from({ length: 12 }, (_, i) => ({
  name: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"][i],
  earnings: 2200 + Math.floor(Math.sin(i / 2) * 400 + Math.random() * 600),
}));

const PAYMENT_HISTORY = [
  { date: "2025-05-20", amount: 1240, type: "Alquiler de vehículo", status: "paid" },
  { date: "2025-05-13", amount: 1240, type: "Alquiler de vehículo", status: "paid" },
  { date: "2025-05-10", amount: 980, type: "Cuota de seguro", status: "paid" },
  { date: "2025-05-06", amount: 1240, type: "Alquiler de vehículo", status: "paid" },
  { date: "2025-04-29", amount: 1240, type: "Alquiler de vehículo", status: "paid" },
  { date: "2025-04-22", amount: 320, type: "Aporte de mantenimiento", status: "paid" },
];

const INCIDENTS = [
  { date: "2025-04-12", title: "Frenado brusco detectado", severity: "warning", resolved: true },
  { date: "2025-03-08", title: "Exceso de velocidad · Av. Libertador", severity: "high", resolved: true },
  { date: "2025-02-22", title: "Reclamo de cliente #4821", severity: "medium", resolved: true },
];

const DOCUMENTS = [
  { name: "Licencia de conducir", expires: "2027-08-15", status: "valid" },
  { name: "Verificación de antecedentes", expires: "2026-03-20", status: "valid" },
  { name: "Apto médico", expires: "2025-09-10", status: "valid" },
  { name: "DNI", expires: "2030-01-30", status: "valid" },
];

export default function DriverDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const driver = drivers.find((d) => d.id === id) ?? drivers[0];

  return (
    <div className="p-6 space-y-6">
      <div>
        <Button variant="ghost" size="sm" asChild className="mb-3">
          <Link href="/drivers/list">
            <ArrowLeft className="h-4 w-4" /> Volver a conductores
          </Link>
        </Button>

        <Card className="overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-primary/20 via-info/15 to-success/15 relative">
            <div className="absolute inset-0 grid-bg opacity-30" />
          </div>
          <CardContent className="p-6 -mt-16 relative">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="flex items-end gap-4">
                <Avatar className="h-24 w-24 ring-4 ring-card shadow-glow">
                  <AvatarImage src={driver.avatar} />
                  <AvatarFallback className="text-2xl">{driver.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="pb-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-2xl font-semibold">{driver.name}</h1>
                    <Badge variant="success">Activo</Badge>
                    <Badge variant={driver.tier === "Platinum" ? "default" : "muted"}>
                      <Award className="h-3 w-3 mr-1" /> {driver.tier}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {driver.id} · Ingresó el {formatDate(driver.joinedAt)} · {driver.city}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <MessageSquare className="h-4 w-4" /> Mensaje
                </Button>
                <Button variant="outline" size="sm">
                  <Phone className="h-4 w-4" /> Llamar
                </Button>
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4" /> Editar
                </Button>
                <Button size="sm">
                  <Share2 className="h-4 w-4" /> Compartir perfil
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10 text-success">
              <Star className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Score de comportamiento</p>
              <p className="text-2xl font-semibold">{driver.score}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-info/10 text-info">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total de viajes</p>
              <p className="text-2xl font-semibold">{formatNumber(driver.totalTrips)}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Wallet className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Ingresos del mes</p>
              <p className="text-2xl font-semibold">{formatCurrency(driver.monthlyEarnings)}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10 text-warning">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Puntos de fidelización</p>
              <p className="text-2xl font-semibold">{formatNumber(driver.loyaltyPoints)}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="overview">Resumen</TabsTrigger>
          <TabsTrigger value="finance">Financiero</TabsTrigger>
          <TabsTrigger value="incidents">Incidencias</TabsTrigger>
          <TabsTrigger value="documents">Documentos</TabsTrigger>
          <TabsTrigger value="vehicle">Vehículo</TabsTrigger>
          <TabsTrigger value="loyalty">Fidelización y capacitación</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Historial de ingresos</CardTitle>
                <p className="text-sm text-muted-foreground">Últimos 12 meses</p>
              </CardHeader>
              <CardContent>
                <AreaChart
                  data={EARNINGS_HISTORY}
                  series={[{ key: "earnings", color: "hsl(var(--success))", name: "Ingresos" }]}
                  height={260}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Información de contacto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{driver.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{driver.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{driver.city}, Argentina</span>
                </div>
                <Separator />
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Miembro desde {formatDate(driver.joinedAt)}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="h-4 w-4 text-muted-foreground" />
                  <span>Calificación de clientes: {driver.rating.toFixed(2)}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="finance" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="p-5">
                <p className="text-xs text-muted-foreground">Saldo actual</p>
                <p
                  className={`text-2xl font-semibold mt-1 ${
                    driver.balance < 0 ? "text-destructive" : "text-success"
                  }`}
                >
                  {driver.balance < 0 ? "-" : ""}{formatCurrency(Math.abs(driver.balance))}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5">
                <p className="text-xs text-muted-foreground">Ingresos totales</p>
                <p className="text-2xl font-semibold mt-1">{formatCurrency(driver.monthlyEarnings * 14)}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5">
                <p className="text-xs text-muted-foreground">Promedio mensual</p>
                <p className="text-2xl font-semibold mt-1">{formatCurrency(driver.monthlyEarnings)}</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Historial de pagos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {PAYMENT_HISTORY.map((p, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-lg border border-border/70">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-success/10 text-success">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{p.type}</p>
                      <p className="text-xs text-muted-foreground">{formatDate(p.date)}</p>
                    </div>
                    <p className="text-sm font-semibold">{formatCurrency(p.amount)}</p>
                    <Badge variant="success">Pagado</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="incidents">
          <Card>
            <CardHeader>
              <CardTitle>Historial de incidencias</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {INCIDENTS.map((inc, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-lg border border-border/70">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                        inc.severity === "high"
                          ? "bg-destructive/10 text-destructive"
                          : inc.severity === "medium"
                            ? "bg-warning/10 text-warning"
                            : "bg-info/10 text-info"
                      }`}
                    >
                      <AlertTriangle className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{inc.title}</p>
                      <p className="text-xs text-muted-foreground">{formatDate(inc.date)}</p>
                    </div>
                    {inc.resolved && (
                      <Badge variant="success">
                        <CheckCircle2 className="h-3 w-3 mr-1" /> Resuelto
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents">
          <Card>
            <CardHeader>
              <CardTitle>Documentos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {DOCUMENTS.map((d, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg border border-border/70">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{d.name}</p>
                      <p className="text-xs text-muted-foreground">Vence: {d.expires}</p>
                    </div>
                    <Badge variant="success">
                      <ShieldCheck className="h-3 w-3 mr-1" /> Vigente
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vehicle">
          {driver.vehicleId && (
            <Card>
              <CardHeader>
                <CardTitle>Vehículo asignado</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row gap-6 items-center">
                  <div className="h-32 w-44 rounded-lg overflow-hidden bg-muted shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop"
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{driver.vehicleId}</h3>
                    <p className="text-sm text-muted-foreground">Toyota Hilux · {driver.vehiclePlate}</p>
                    <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Asignado desde</p>
                        <p className="font-medium">10 May 2025</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Total km</p>
                        <p className="font-medium">12.840</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Score de salud</p>
                        <p className="font-medium">87</p>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" asChild>
                    <Link href={`/fleet/vehicles/${driver.vehicleId}`}>
                      <Truck className="h-4 w-4" /> Ver vehículo
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="loyalty" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-warning" /> Estado de fidelización
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center py-4">
                  <RadialGauge
                    value={driver.loyaltyPoints}
                    max={10000}
                    size={160}
                    color="hsl(var(--warning))"
                    label="Puntos"
                  />
                </div>
                <Separator className="my-4" />
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Nivel actual</span>
                    <Badge variant="default">{driver.tier}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Próximo nivel</span>
                    <span className="font-medium">Platinum (10.000 pts)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total canjeado</span>
                    <span className="font-medium">12.400 pts</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-info" /> Progreso de capacitación
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Excelencia en manejo defensivo</span>
                    <span className="font-medium">100%</span>
                  </div>
                  <Progress value={100} className="h-2" indicatorClassName="bg-success" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Atención al cliente</span>
                    <span className="font-medium">{driver.trainingProgress}%</span>
                  </div>
                  <Progress value={driver.trainingProgress} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Mantenimiento básico</span>
                    <span className="font-medium">42%</span>
                  </div>
                  <Progress value={42} className="h-2" indicatorClassName="bg-info" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Respuesta ante emergencias</span>
                    <span className="font-medium">0%</span>
                  </div>
                  <Progress value={0} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
