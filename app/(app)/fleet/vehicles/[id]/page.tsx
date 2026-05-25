"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Wrench,
  FileText,
  Camera,
  MapPin,
  CheckCircle2,
  Clock,
  Download,
  Phone,
  Mail,
  Edit,
  Share2,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { AreaChart } from "@/components/charts/area-chart";
import { RadialGauge } from "@/components/charts/radial";
import { vehicles } from "@/lib/mock/vehicles";
import { drivers } from "@/lib/mock/drivers";
import { formatCurrency, formatNumber, formatDate } from "@/lib/utils";

const TIMELINE = [
  {
    date: "2025-05-25",
    title: "Alerta crítica de frenos",
    description: "Sistema detectó anomalía · ticket TCK-4821 creado",
    type: "alert",
  },
  {
    date: "2025-05-23",
    title: "Servicio de 10.000 km completado",
    description: "Taller A · Roberto Vega · $315",
    type: "maintenance",
  },
  {
    date: "2025-05-10",
    title: "Conductor asignado",
    description: "Marcus Chen tomó posesión del vehículo",
    type: "assignment",
  },
  {
    date: "2025-04-28",
    title: "Cambio de aceite y filtro",
    description: "Mantenimiento de rutina · $124",
    type: "maintenance",
  },
  {
    date: "2025-04-15",
    title: "Seguro renovado",
    description: "Póliza anual vigente hasta 2026-04-15",
    type: "document",
  },
  {
    date: "2025-03-22",
    title: "Rotación de neumáticos",
    description: "Las cuatro ruedas rotadas · $48",
    type: "maintenance",
  },
];

const DOCUMENTS = [
  { name: "Título del vehículo", expires: "—", status: "valid" },
  { name: "Póliza de seguro", expires: "2026-04-15", status: "valid" },
  { name: "Inspección técnica (VTV)", expires: "2025-09-12", status: "valid" },
  { name: "Cédula verde", expires: "2025-12-31", status: "valid" },
  { name: "Licencia de operación", expires: "2025-06-30", status: "warning" },
];

const PHOTOS = Array.from({ length: 6 }, (_, i) => `https://images.unsplash.com/photo-${["1494976388531-d1058494cdd8","1503376780353-7e6692767b70","1552519507-da3b142c6e3d","1542362567-b07e54358753","1494905998402-395d579af36f","1571987502227-9231b837d92a"][i]}?w=400&h=240&fit=crop`);

export default function VehicleDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const vehicle = vehicles.find((v) => v.id === id) ?? vehicles[0];
  const driver = drivers.find((d) => d.name === vehicle.driver) ?? drivers[0];

  const mileageHistory = Array.from({ length: 12 }, (_, i) => ({
    name: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"][i],
    mileage: 60000 + i * 2400 + Math.floor(Math.random() * 800),
  }));

  return (
    <div className="p-6 space-y-6">
      <div>
        <Button variant="ghost" size="sm" asChild className="mb-3">
          <Link href="/fleet/vehicles">
            <ArrowLeft className="h-4 w-4" /> Volver a vehículos
          </Link>
        </Button>
        <PageHeader
          title={`${vehicle.brand} ${vehicle.model}`}
          description={`${vehicle.id} · ${vehicle.plate} · ${vehicle.year}`}
          badges={
            <>
              <Badge variant="success">Activo</Badge>
              <Badge variant="muted">{vehicle.type}</Badge>
              <Badge variant="outline">{vehicle.contract}</Badge>
            </>
          }
          actions={
            <>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4" /> Compartir
              </Button>
              <Button variant="outline" size="sm">
                <Edit className="h-4 w-4" /> Editar
              </Button>
              <Button size="sm">
                <Wrench className="h-4 w-4" /> Programar servicio
              </Button>
            </>
          }
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 overflow-hidden">
          <div className="aspect-[21/9] relative overflow-hidden bg-gradient-to-br from-muted via-background to-info/5">
            <img src={vehicle.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Ubicación actual</p>
                <p className="text-sm font-semibold flex items-center gap-1.5 mt-1">
                  <MapPin className="h-4 w-4 text-primary" /> {vehicle.location}
                </p>
              </div>
              <Button variant="default" size="sm">
                <MapPin className="h-4 w-4" /> Trackear en vivo
              </Button>
            </div>
          </div>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="text-xs text-muted-foreground">Kilometraje</p>
                <p className="text-lg font-semibold mt-1">{formatNumber(vehicle.mileage)} km</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Combustible</p>
                <div className="flex items-center gap-2 mt-1">
                  <Progress value={vehicle.fuelLevel} className="h-1.5 flex-1" />
                  <span className="text-lg font-semibold">{vehicle.fuelLevel}%</span>
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Costo mensual</p>
                <p className="text-lg font-semibold mt-1">{formatCurrency(vehicle.monthlyCost)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Próximo servicio</p>
                <p className="text-lg font-semibold mt-1">{formatDate(vehicle.nextService)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>Score de salud</CardTitle>
            <CardDescription>Condición general del vehículo</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center pb-6">
            <RadialGauge value={vehicle.healthScore} label="Salud" size={180} color="hsl(var(--success))" />
            <Separator className="my-4" />
            <div className="w-full space-y-2 text-sm">
              {[
                { label: "Motor", value: 94 },
                { label: "Frenos", value: 68 },
                { label: "Neumáticos", value: 82 },
                { label: "Sistema eléctrico", value: 96 },
              ].map((m) => (
                <div key={m.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">{m.label}</span>
                    <span className="font-medium">{m.value}</span>
                  </div>
                  <Progress
                    value={m.value}
                    className="h-1"
                    indicatorClassName={
                      m.value > 80 ? "bg-success" : m.value > 60 ? "bg-warning" : "bg-destructive"
                    }
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="overview">Resumen</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="maintenance">Mantenimiento</TabsTrigger>
          <TabsTrigger value="documents">Documentos</TabsTrigger>
          <TabsTrigger value="photos">Fotos</TabsTrigger>
          <TabsTrigger value="driver">Conductor</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Evolución de kilometraje</CardTitle>
                <CardDescription>Acumulado de los últimos 12 meses</CardDescription>
              </CardHeader>
              <CardContent>
                <AreaChart
                  data={mileageHistory}
                  series={[{ key: "mileage", color: "hsl(var(--primary))", name: "Km" }]}
                  height={240}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Especificaciones</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                {[
                  { label: "Marca", value: vehicle.brand },
                  { label: "Modelo", value: vehicle.model },
                  { label: "Año", value: vehicle.year },
                  { label: "Tipo", value: vehicle.type },
                  { label: "Patente", value: vehicle.plate },
                  { label: "Contrato", value: vehicle.contract },
                  { label: "Seguro", value: vehicle.insuranceStatus === "active" ? "Activo" : vehicle.insuranceStatus === "pending" ? "Pendiente" : "Vencido" },
                ].map((s) => (
                  <div key={s.label} className="flex justify-between">
                    <span className="text-muted-foreground">{s.label}</span>
                    <span className="font-medium">{s.value}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="timeline">
          <Card>
            <CardHeader>
              <CardTitle>Timeline operativa</CardTitle>
              <CardDescription>Historial completo de eventos</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative space-y-6 pl-6">
                <div className="absolute left-2 top-2 bottom-2 w-px bg-border" />
                {TIMELINE.map((e, i) => (
                  <div key={i} className="relative">
                    <div
                      className={`absolute -left-[18px] top-0.5 h-3 w-3 rounded-full ring-4 ring-background ${
                        e.type === "alert"
                          ? "bg-destructive"
                          : e.type === "maintenance"
                            ? "bg-warning"
                            : e.type === "assignment"
                              ? "bg-primary"
                              : "bg-info"
                      }`}
                    />
                    <div>
                      <p className="text-xs text-muted-foreground">{formatDate(e.date)}</p>
                      <p className="text-sm font-semibold mt-0.5">{e.title}</p>
                      <p className="text-sm text-muted-foreground mt-1">{e.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="maintenance">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Historial de mantenimiento</CardTitle>
                <CardDescription>Todos los registros y próximas visitas</CardDescription>
              </div>
              <Button size="sm">
                <Wrench className="h-4 w-4" /> Programar nuevo
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { date: "2025-05-23", title: "Servicio de 10.000 km", workshop: "Taller A · Roberto Vega", cost: 315, status: "completed" },
                  { date: "2025-04-28", title: "Cambio de aceite y filtro", workshop: "Taller A · Carlos Méndez", cost: 124, status: "completed" },
                  { date: "2025-03-22", title: "Rotación de neumáticos", workshop: "Taller B · Miguel Torres", cost: 48, status: "completed" },
                  { date: "2025-06-15", title: "Inspección anual", workshop: "Taller C", cost: 180, status: "scheduled" },
                  { date: "2025-07-10", title: "Cambio de líquido de frenos", workshop: "Taller A", cost: 95, status: "scheduled" },
                ].map((m, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-lg border border-border/70 hover:bg-muted/30">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                        m.status === "completed" ? "bg-success/10 text-success" : "bg-info/10 text-info"
                      }`}
                    >
                      {m.status === "completed" ? <CheckCircle2 className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{m.title}</p>
                      <p className="text-xs text-muted-foreground">{m.workshop}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">{formatCurrency(m.cost)}</p>
                      <p className="text-xs text-muted-foreground">{formatDate(m.date)}</p>
                    </div>
                    <Badge variant={m.status === "completed" ? "success" : "info"}>
                      {m.status === "completed" ? "Completado" : "Programado"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Documentos</CardTitle>
                <CardDescription>Documentación legal y de cumplimiento</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4" /> Descargar todo
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {DOCUMENTS.map((d, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg border border-border/70 hover:bg-muted/30">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{d.name}</p>
                      <p className="text-xs text-muted-foreground">Vence: {d.expires}</p>
                    </div>
                    <Badge variant={d.status === "valid" ? "success" : "warning"}>
                      {d.status === "valid" ? "Vigente" : "Por vencer"}
                    </Badge>
                    <Button variant="ghost" size="icon-sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="photos">
          <Card>
            <CardHeader>
              <CardTitle>Fotos del vehículo</CardTitle>
              <CardDescription>Últimas capturas del estado</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {PHOTOS.map((url, i) => (
                  <div
                    key={i}
                    className="aspect-[4/3] rounded-lg overflow-hidden bg-muted relative group cursor-pointer"
                  >
                    <img src={url} alt="" className="h-full w-full object-cover group-hover:scale-105 transition-transform" />
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 flex items-center justify-center transition-colors">
                      <Camera className="h-6 w-6 text-white opacity-0 group-hover:opacity-100" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="driver">
          <Card>
            <CardHeader>
              <CardTitle>Conductor asignado</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex items-center gap-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={driver.avatar} />
                    <AvatarFallback>{driver.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-lg font-semibold">{driver.name}</h3>
                    <p className="text-sm text-muted-foreground">{driver.id} · Nivel {driver.tier}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="success">Activo</Badge>
                      <Badge variant="muted">Score {driver.score}</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex-1 grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    {driver.phone}
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    {driver.email}
                  </div>
                  <div>
                    <p className="text-muted-foreground">Total de viajes</p>
                    <p className="font-semibold">{formatNumber(driver.totalTrips)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Ingresos del mes</p>
                    <p className="font-semibold">{formatCurrency(driver.monthlyEarnings)}</p>
                  </div>
                </div>
                <Button asChild>
                  <Link href={`/drivers/${driver.id}`}>Ver perfil</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
