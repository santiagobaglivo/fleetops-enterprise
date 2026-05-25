"use client";

import * as React from "react";
import Link from "next/link";
import {
  Search,
  Filter,
  Download,
  Plus,
  MoreHorizontal,
  Eye,
  Wallet,
  ChevronLeft,
  ChevronRight,
  Phone,
  Mail,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card } from "@/components/ui/card";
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { drivers } from "@/lib/mock/drivers";
import { formatCurrency, formatNumber } from "@/lib/utils";

const STATUS_LABEL: Record<string, string> = {
  active: "Activo",
  suspended: "Suspendido",
  inactive: "Inactivo",
  onboarding: "Onboarding",
};

const STATUS_VARIANT: Record<string, "success" | "warning" | "destructive" | "info" | "muted"> = {
  active: "success",
  suspended: "destructive",
  inactive: "muted",
  onboarding: "info",
};

const TIER_VARIANT: Record<string, "default" | "warning" | "info" | "muted"> = {
  Platinum: "default",
  Gold: "warning",
  Silver: "info",
  Bronze: "muted",
};

export default function DriversListPage() {
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [tierFilter, setTierFilter] = React.useState("all");

  const filtered = drivers.filter((d) => {
    const matchSearch =
      !search ||
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.id.toLowerCase().includes(search.toLowerCase()) ||
      d.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || d.status === statusFilter;
    const matchTier = tierFilter === "all" || d.tier === tierFilter;
    return matchSearch && matchStatus && matchTier;
  });

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Todos los conductores"
        description={`Gestioná tu base de conductores · ${formatNumber(drivers.length)} cargados`}
        actions={
          <>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4" /> Exportar
            </Button>
            <Button size="sm" asChild>
              <Link href="/commercial/onboarding">
                <Plus className="h-4 w-4" /> Nuevo conductor
              </Link>
            </Button>
          </>
        }
      />

      <Card>
        <div className="flex flex-col gap-3 p-4 border-b border-border/70 md:flex-row md:items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre, ID, email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-9"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40 h-9">
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los estados</SelectItem>
              <SelectItem value="active">Activo</SelectItem>
              <SelectItem value="suspended">Suspendido</SelectItem>
              <SelectItem value="inactive">Inactivo</SelectItem>
              <SelectItem value="onboarding">Onboarding</SelectItem>
            </SelectContent>
          </Select>
          <Select value={tierFilter} onValueChange={setTierFilter}>
            <SelectTrigger className="w-32 h-9">
              <SelectValue placeholder="Nivel" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los niveles</SelectItem>
              <SelectItem value="Platinum">Platinum</SelectItem>
              <SelectItem value="Gold">Gold</SelectItem>
              <SelectItem value="Silver">Silver</SelectItem>
              <SelectItem value="Bronze">Bronze</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4" /> Más
          </Button>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Conductor</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Nivel</TableHead>
              <TableHead>Score</TableHead>
              <TableHead>Vehículo</TableHead>
              <TableHead>Ciudad</TableHead>
              <TableHead className="text-right">Ingresos (mes)</TableHead>
              <TableHead className="text-right">Saldo</TableHead>
              <TableHead className="w-8" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.slice(0, 16).map((d) => (
              <TableRow key={d.id} className="cursor-pointer">
                <TableCell>
                  <Link href={`/drivers/${d.id}`} className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={d.avatar} />
                      <AvatarFallback>{d.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{d.name}</p>
                      <p className="text-xs text-muted-foreground">{d.email}</p>
                    </div>
                  </Link>
                </TableCell>
                <TableCell>
                  <Badge variant={STATUS_VARIANT[d.status]}>
                    {STATUS_LABEL[d.status]}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={TIER_VARIANT[d.tier]}>{d.tier}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 w-24">
                    <Progress
                      value={d.score}
                      className="h-1.5 flex-1"
                      indicatorClassName={
                        d.score > 80 ? "bg-success" : d.score > 60 ? "bg-warning" : "bg-destructive"
                      }
                    />
                    <span className="text-xs font-medium">{d.score}</span>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {d.vehiclePlate ?? "—"}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{d.city}</TableCell>
                <TableCell className="text-right text-sm font-medium">
                  {formatCurrency(d.monthlyEarnings)}
                </TableCell>
                <TableCell
                  className={`text-right text-sm font-medium ${
                    d.balance < 0 ? "text-destructive" : ""
                  }`}
                >
                  {d.balance < 0 ? "-" : ""}{formatCurrency(Math.abs(d.balance))}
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
                        <Link href={`/drivers/${d.id}`}>
                          <Eye /> Ver perfil
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Wallet /> Detalle financiero
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Mail /> Enviar mensaje
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Phone /> Llamar
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        Suspender cuenta
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="flex items-center justify-between p-4 border-t border-border/70">
          <p className="text-xs text-muted-foreground">
            Mostrando 16 de {filtered.length} conductores
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon-sm">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            {[1, 2, 3].map((p) => (
              <Button key={p} variant={p === 1 ? "default" : "outline"} size="icon-sm">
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
