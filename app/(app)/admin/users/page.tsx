"use client";

import * as React from "react";
import {
  ShieldCheck,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Edit,
  Trash2,
  Lock,
  CheckCircle2,
  Crown,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { systemUsers, roles } from "@/lib/mock/admin";
import { formatRelative } from "@/lib/utils";

const STATUS_LABEL: Record<string, string> = {
  active: "Activo",
  pending: "Pendiente",
  inactive: "Inactivo",
};

const STATUS_VARIANT: Record<string, "success" | "warning" | "muted"> = {
  active: "success",
  pending: "warning",
  inactive: "muted",
};

const ROLE_LABEL: Record<string, string> = {
  Admin: "Admin",
  Operations: "Operaciones",
  Finance: "Finanzas",
  Support: "Soporte",
  Viewer: "Solo lectura",
};

const ROLE_VARIANT: Record<string, "default" | "info" | "warning" | "success" | "muted"> = {
  Admin: "default",
  Operations: "info",
  Finance: "warning",
  Support: "success",
  Viewer: "muted",
};

export default function UsersPage() {
  const [search, setSearch] = React.useState("");
  const filtered = systemUsers.filter(
    (u) =>
      !search ||
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Usuarios y permisos"
        description="Usuarios del sistema, roles, seguridad y gestión de accesos."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Lock className="h-4 w-4" /> Políticas de seguridad
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4" /> Invitar usuario
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Usuarios totales" value="38" icon={ShieldCheck} tone="primary" />
        <StatCard
          label="Activos"
          value="35"
          subtext="2 con invitación pendiente"
          icon={CheckCircle2}
          tone="success"
          delay={0.05}
        />
        <StatCard label="Administradores" value="3" subtext="Acceso nivel C" icon={Crown} tone="warning" delay={0.1} />
        <StatCard
          label="2FA activado"
          value="78%"
          subtext="Objetivo: 100%"
          icon={Lock}
          tone="info"
          delay={0.15}
        />
      </div>

      <Tabs defaultValue="users">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="users">Usuarios</TabsTrigger>
          <TabsTrigger value="roles">Roles</TabsTrigger>
        </TabsList>

        <TabsContent value="users">
          <Card>
            <div className="flex items-center gap-2 p-3 border-b border-border/70">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar usuarios..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 h-9"
                />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4" /> Filtrar
              </Button>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Usuario</TableHead>
                  <TableHead>Rol</TableHead>
                  <TableHead>Departamento</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>2FA</TableHead>
                  <TableHead>Última actividad</TableHead>
                  <TableHead className="w-8" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={u.avatar} />
                          <AvatarFallback>{u.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{u.name}</p>
                          <p className="text-xs text-muted-foreground">{u.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={ROLE_VARIANT[u.role]}>{ROLE_LABEL[u.role]}</Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{u.department}</TableCell>
                    <TableCell>
                      <Badge variant={STATUS_VARIANT[u.status]}>
                        {STATUS_LABEL[u.status]}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {u.twoFactorEnabled ? (
                        <Badge variant="success" className="text-[10px]">Activo</Badge>
                      ) : (
                        <Badge variant="warning" className="text-[10px]">Desactivado</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {formatRelative(u.lastActive)}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon-sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem><Edit /> Editar usuario</DropdownMenuItem>
                          <DropdownMenuItem><Lock /> Resetear contraseña</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 /> Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="roles">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {roles.map((r) => (
              <Card key={r.name}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{ROLE_LABEL[r.name as keyof typeof ROLE_LABEL] ?? r.name}</CardTitle>
                    <Badge variant={ROLE_VARIANT[r.name as keyof typeof ROLE_VARIANT] ?? "muted"}>
                      {r.users} usuarios
                    </Badge>
                  </div>
                  <CardDescription>
                    {r.name === "Admin"
                      ? "Acceso completo al sistema incluyendo gestión de usuarios y facturación."
                      : r.name === "Operations"
                        ? "Gestionar flota, conductores y workflows operativos."
                        : r.name === "Finance"
                          ? "Acceso a dashboards financieros, pagos y reportes."
                          : r.name === "Support"
                            ? "Gestionar tickets, comunicación con conductores e incidencias."
                            : "Acceso de solo lectura a dashboards y reportes."}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3 text-center pt-2 border-t border-border/70">
                    <div>
                      <p className="text-2xl font-semibold">{r.permissions}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
                        Permisos
                      </p>
                    </div>
                    <div>
                      <p className="text-2xl font-semibold">{r.users}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
                        Asignados
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-3">
                    Gestionar permisos
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
