"use client";

import * as React from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Filter,
  Download,
  LayoutGrid,
  List,
  Eye,
  MoreHorizontal,
  Wrench,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  MapPin,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import { vehicles, type Vehicle } from "@/lib/mock/vehicles";
import { formatCurrency, formatNumber } from "@/lib/utils";

const STATUS_CONFIG: Record<
  string,
  { label: string; variant: "success" | "info" | "warning" | "destructive" | "muted" }
> = {
  active: { label: "Activo", variant: "success" },
  rented: { label: "Alquilado", variant: "info" },
  maintenance: { label: "Mantenimiento", variant: "warning" },
  "out-of-service": { label: "Fuera de servicio", variant: "destructive" },
};

function VehicleCard({ v }: { v: Vehicle }) {
  const s = STATUS_CONFIG[v.status];
  return (
    <Link href={`/fleet/vehicles/${v.id}`}>
      <Card className="overflow-hidden hover:shadow-elevated transition-shadow group cursor-pointer h-full">
        <div className="relative aspect-[16/9] bg-gradient-to-br from-muted to-muted/40 overflow-hidden">
          <img
            src={v.image}
            alt={v.model}
            className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
            <Badge variant={s.variant} className="backdrop-blur shadow-soft">
              {s.label}
            </Badge>
            <div className="rounded-md bg-background/80 backdrop-blur px-2 py-1 text-xs font-medium shadow-soft">
              {v.id}
            </div>
          </div>
        </div>
        <CardContent className="p-4 space-y-3">
          <div>
            <h3 className="text-sm font-semibold">
              {v.brand} {v.model}
            </h3>
            <p className="text-xs text-muted-foreground">
              {v.year} · {v.type} · {v.plate}
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-muted-foreground">Score de salud</span>
              <span className="font-semibold">{v.healthScore}/100</span>
            </div>
            <Progress
              value={v.healthScore}
              className="h-1.5"
              indicatorClassName={
                v.healthScore > 80
                  ? "bg-success"
                  : v.healthScore > 60
                    ? "bg-warning"
                    : "bg-destructive"
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-border/70">
            <div>
              <p className="text-muted-foreground">Kilometraje</p>
              <p className="font-medium">{formatNumber(v.mileage)} km</p>
            </div>
            <div>
              <p className="text-muted-foreground">Conductor</p>
              <p className="font-medium truncate">{v.driver ?? "Sin asignar"}</p>
            </div>
            <div className="col-span-2">
              <p className="text-muted-foreground flex items-center gap-1">
                <MapPin className="h-3 w-3" /> {v.location}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

export default function VehiclesPage() {
  const [view, setView] = React.useState<"table" | "grid">("table");
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<string>("all");
  const [typeFilter, setTypeFilter] = React.useState<string>("all");

  const filtered = vehicles.filter((v) => {
    const matchSearch =
      !search ||
      v.id.toLowerCase().includes(search.toLowerCase()) ||
      v.plate.toLowerCase().includes(search.toLowerCase()) ||
      v.brand.toLowerCase().includes(search.toLowerCase()) ||
      v.model.toLowerCase().includes(search.toLowerCase()) ||
      (v.driver?.toLowerCase().includes(search.toLowerCase()) ?? false);
    const matchStatus = statusFilter === "all" || v.status === statusFilter;
    const matchType = typeFilter === "all" || v.type === typeFilter;
    return matchSearch && matchStatus && matchType;
  });

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Vehículos"
        description={`Gestioná y monitoreá los ${vehicles.length} vehículos de tu operación.`}
        actions={
          <>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4" /> Exportar
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4" /> Agregar vehículo
            </Button>
          </>
        }
      />

      <Card>
        <div className="flex flex-col gap-3 p-4 border-b border-border/70 md:flex-row md:items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por ID, patente, modelo, conductor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-9"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40 h-9">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="active">Activo</SelectItem>
                <SelectItem value="rented">Alquilado</SelectItem>
                <SelectItem value="maintenance">Mantenimiento</SelectItem>
                <SelectItem value="out-of-service">Fuera de servicio</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-32 h-9">
                <SelectValue placeholder="Tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los tipos</SelectItem>
                <SelectItem value="Sedan">Sedán</SelectItem>
                <SelectItem value="SUV">SUV</SelectItem>
                <SelectItem value="Van">Van</SelectItem>
                <SelectItem value="Pickup">Pickup</SelectItem>
                <SelectItem value="Hatchback">Hatchback</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4" /> Más filtros
            </Button>
            <div className="ml-auto md:ml-2 flex items-center gap-1 rounded-md border border-border p-0.5">
              <Button
                variant={view === "table" ? "secondary" : "ghost"}
                size="icon-sm"
                onClick={() => setView("table")}
              >
                <List className="h-4 w-4" />
              </Button>
              <Button
                variant={view === "grid" ? "secondary" : "ghost"}
                size="icon-sm"
                onClick={() => setView("grid")}
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {view === "table" ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>
                  <button className="flex items-center gap-1 hover:text-foreground">
                    Vehículo <ArrowUpDown className="h-3 w-3" />
                  </button>
                </TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Conductor</TableHead>
                <TableHead>Kilometraje</TableHead>
                <TableHead>Salud</TableHead>
                <TableHead>Ubicación</TableHead>
                <TableHead className="text-right">Costo mensual</TableHead>
                <TableHead className="w-8" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.slice(0, 18).map((v) => {
                const s = STATUS_CONFIG[v.status];
                return (
                  <TableRow key={v.id} className="cursor-pointer">
                    <TableCell>
                      <Link href={`/fleet/vehicles/${v.id}`} className="flex items-center gap-3">
                        <div className="h-9 w-12 rounded-md bg-muted overflow-hidden shrink-0">
                          <img src={v.image} alt={v.model} className="h-full w-full object-cover" />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{v.id}</p>
                          <p className="text-xs text-muted-foreground">
                            {v.brand} {v.model} · {v.plate}
                          </p>
                        </div>
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Badge variant={s.variant}>{s.label}</Badge>
                    </TableCell>
                    <TableCell className="text-sm">
                      {v.driver ?? <span className="text-muted-foreground">—</span>}
                    </TableCell>
                    <TableCell className="text-sm">{formatNumber(v.mileage)} km</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 w-32">
                        <Progress
                          value={v.healthScore}
                          className="h-1.5 flex-1"
                          indicatorClassName={
                            v.healthScore > 80
                              ? "bg-success"
                              : v.healthScore > 60
                                ? "bg-warning"
                                : "bg-destructive"
                          }
                        />
                        <span className="text-xs font-medium w-8">{v.healthScore}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {v.location.split(" · ")[1] ?? v.location}
                    </TableCell>
                    <TableCell className="text-sm font-medium text-right">
                      {formatCurrency(v.monthlyCost)}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon-sm" onClick={(e) => e.preventDefault()}>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem asChild>
                            <Link href={`/fleet/vehicles/${v.id}`}>
                              <Eye /> Ver detalle
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Wrench /> Programar mantenimiento
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <MapPin /> Localizar vehículo
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">
                            Sacar de servicio
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
            {filtered.slice(0, 12).map((v) => (
              <VehicleCard key={v.id} v={v} />
            ))}
          </div>
        )}

        <div className="flex items-center justify-between p-4 border-t border-border/70">
          <p className="text-xs text-muted-foreground">
            Mostrando {Math.min(view === "table" ? 18 : 12, filtered.length)} de {filtered.length} vehículos
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon-sm">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            {[1, 2, 3].map((p) => (
              <Button
                key={p}
                variant={p === 1 ? "default" : "outline"}
                size="icon-sm"
              >
                {p}
              </Button>
            ))}
            <Button variant="outline" size="icon-sm">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
