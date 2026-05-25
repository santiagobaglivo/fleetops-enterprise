"use client";

import {
  Search,
  Filter,
  Layers,
  Navigation,
  Truck,
  Activity,
  AlertTriangle,
  Clock,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FleetMap } from "@/components/shared/fleet-map";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";

const TRACKED_VEHICLES = [
  { id: "FL-2841", driver: "Marcus Chen", speed: 62, status: "En ruta" },
  { id: "FL-1209", driver: "Aisha Patel", speed: 0, status: "Detenido" },
  { id: "FL-3344", driver: "Diego Fernández", speed: 48, status: "En ruta" },
  { id: "FL-0921", driver: "Sophia Müller", speed: 0, status: "Alerta" },
  { id: "FL-1180", driver: "Liam O'Connor", speed: 35, status: "En ruta" },
  { id: "FL-7711", driver: "Yuki Tanaka", speed: 71, status: "En ruta" },
  { id: "FL-4488", driver: "—", speed: 0, status: "Taller" },
  { id: "FL-2200", driver: "Carla Mendes", speed: 56, status: "En ruta" },
];

const GEOFENCES = [
  { name: "Buenos Aires centro", vehicles: 18, status: "active" },
  { name: "Zona aeropuerto", vehicles: 7, status: "active" },
  { name: "Parque industrial", vehicles: 4, status: "active" },
  { name: "Área restringida", vehicles: 0, status: "alert" },
];

const ALERTS = [
  { id: "AL-091", vehicle: "FL-0921", message: "Velocidad excedida · 92 km/h en zona de 60", time: "Hace 2 min", severity: "high" },
  { id: "AL-090", vehicle: "FL-1209", message: "Vehículo detenido por más de 45 min", time: "Hace 12 min", severity: "medium" },
  { id: "AL-089", vehicle: "FL-3344", message: "Salida de la geocerca asignada", time: "Hace 1 h", severity: "medium" },
];

export default function FleetMapPage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Mapa de flota en vivo"
        description="Tracking en tiempo real de todos los vehículos con geocercas, rutas y alertas."
        badges={
          <Badge variant="success" className="gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
            En vivo · 218 vehículos trackeando
          </Badge>
        }
        actions={
          <>
            <Button variant="outline" size="sm">
              <Layers className="h-4 w-4" /> Capas
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4" /> Filtros
            </Button>
            <Button size="sm">
              <Navigation className="h-4 w-4" /> Enviar ruta
            </Button>
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-4">
        <Card className="lg:col-span-3 overflow-hidden p-0">
          <div className="flex items-center gap-2 p-3 border-b border-border/70 bg-muted/30">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Buscar vehículo, conductor, ubicación..." className="pl-9 h-8" />
            </div>
            <Tabs defaultValue="all">
              <TabsList className="h-8">
                <TabsTrigger value="all" className="text-xs">Todos</TabsTrigger>
                <TabsTrigger value="active" className="text-xs">Activos</TabsTrigger>
                <TabsTrigger value="idle" className="text-xs">Detenidos</TabsTrigger>
                <TabsTrigger value="alert" className="text-xs">Alertas</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          <div className="p-3">
            <FleetMap height={620} />
          </div>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Layers className="h-4 w-4" /> Capas del mapa
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              {[
                { id: "vehicles", label: "Marcadores de vehículos", checked: true },
                { id: "routes", label: "Rutas activas", checked: true },
                { id: "geofences", label: "Geocercas", checked: true },
                { id: "traffic", label: "Datos de tráfico", checked: false },
                { id: "heatmap", label: "Mapa de calor", checked: false },
              ].map((l) => (
                <div key={l.id} className="flex items-center justify-between">
                  <Label htmlFor={l.id} className="cursor-pointer">{l.label}</Label>
                  <Switch id={l.id} defaultChecked={l.checked} />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3 flex flex-row items-center justify-between">
              <CardTitle className="text-sm flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-destructive" /> Alertas activas
              </CardTitle>
              <Badge variant="destructive" className="text-[10px]">{ALERTS.length}</Badge>
            </CardHeader>
            <CardContent className="space-y-2">
              {ALERTS.map((a) => (
                <div
                  key={a.id}
                  className={`rounded-md border p-2.5 cursor-pointer hover:bg-muted/40 transition ${
                    a.severity === "high" ? "border-destructive/30 bg-destructive/5" : "border-warning/30"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold">{a.vehicle}</span>
                    <span className="text-[10px] text-muted-foreground ml-auto flex items-center gap-1">
                      <Clock className="h-2.5 w-2.5" /> {a.time}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{a.message}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Geocercas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {GEOFENCES.map((g) => (
                <div key={g.name} className="flex items-center justify-between rounded-md p-2 hover:bg-muted/40 cursor-pointer">
                  <div>
                    <p className="text-xs font-medium">{g.name}</p>
                    <p className="text-[10px] text-muted-foreground">{g.vehicles} vehículos</p>
                  </div>
                  <Badge variant={g.status === "active" ? "success" : "destructive"} className="text-[10px]">
                    {g.status === "active" ? "Activa" : "Alerta"}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-sm">Vehículos trackeando</CardTitle>
          <p className="text-xs text-muted-foreground">Datos actualizados cada 5 segundos</p>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-64">
            <div className="space-y-1">
              {[...TRACKED_VEHICLES, ...TRACKED_VEHICLES].map((v, i) => (
                <div
                  key={i}
                  className="grid grid-cols-4 items-center gap-2 p-2 rounded-md hover:bg-muted/40 text-sm"
                >
                  <div className="flex items-center gap-2">
                    <Truck className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="font-medium">{v.id}</span>
                  </div>
                  <span className="text-muted-foreground">{v.driver}</span>
                  <div className="flex items-center gap-1.5">
                    <Activity className="h-3.5 w-3.5 text-muted-foreground" />
                    <span>{v.speed} km/h</span>
                  </div>
                  <Badge
                    variant={
                      v.status === "Alerta" ? "destructive" : v.status === "En ruta" ? "success" : "muted"
                    }
                    className="w-fit ml-auto"
                  >
                    {v.status}
                  </Badge>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
