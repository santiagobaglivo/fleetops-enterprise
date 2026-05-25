"use client";

import * as React from "react";
import {
  Plus,
  Filter,
  Search,
  Clock,
  ArrowUpRight,
  User,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { tickets } from "@/lib/mock/operations";
import { formatRelative } from "@/lib/utils";

const PRIORITY_LABEL: Record<string, string> = {
  critical: "Crítica",
  high: "Alta",
  medium: "Media",
  low: "Baja",
};

const PRIORITY_VARIANT: Record<string, "destructive" | "warning" | "info" | "muted"> = {
  critical: "destructive",
  high: "warning",
  medium: "info",
  low: "muted",
};

const STATUS_LABEL: Record<string, string> = {
  open: "Abierto",
  "in-progress": "En progreso",
  resolved: "Resuelto",
  escalated: "Escalado",
  closed: "Cerrado",
};

const STATUS_COLORS: Record<string, string> = {
  open: "bg-info",
  "in-progress": "bg-warning",
  resolved: "bg-success",
  escalated: "bg-destructive",
  closed: "bg-muted-foreground",
};

const COLUMNS = [
  { id: "open", title: "Abiertos", color: "text-info" },
  { id: "in-progress", title: "En progreso", color: "text-warning" },
  { id: "escalated", title: "Escalados", color: "text-destructive" },
  { id: "resolved", title: "Resueltos", color: "text-success" },
];

export default function TicketsPage() {
  const [view, setView] = React.useState<"kanban" | "list">("kanban");
  const [search, setSearch] = React.useState("");

  const filtered = tickets.filter(
    (t) =>
      !search ||
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Tickets operativos"
        description="Seguimiento, priorización y resolución de incidentes y solicitudes operativas."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4" /> Filtros
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4" /> Nuevo ticket
            </Button>
          </>
        }
      />

      <Card>
        <div className="flex items-center gap-2 p-3 border-b border-border/70">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar tickets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-9"
            />
          </div>
          <Tabs value={view} onValueChange={(v) => setView(v as any)}>
            <TabsList className="h-9">
              <TabsTrigger value="kanban" className="text-xs">Tablero</TabsTrigger>
              <TabsTrigger value="list" className="text-xs">Lista</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="p-4">
          {view === "kanban" ? (
            <div className="grid gap-4 lg:grid-cols-4 overflow-x-auto">
              {COLUMNS.map((col) => {
                const colTickets = filtered.filter((t) => t.status === col.id);
                return (
                  <div key={col.id} className="min-w-[260px]">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className={`text-sm font-semibold ${col.color}`}>
                        {col.title}
                      </h3>
                      <Badge variant="muted">{colTickets.length}</Badge>
                    </div>
                    <div className="space-y-2 min-h-[200px]">
                      {colTickets.map((t) => (
                        <Card
                          key={t.id}
                          className="cursor-pointer hover:shadow-elevated transition-shadow"
                        >
                          <CardContent className="p-3 space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-mono text-muted-foreground">
                                {t.id}
                              </span>
                              <Badge
                                variant={PRIORITY_VARIANT[t.priority]}
                                className="text-[10px] px-1.5 py-0"
                              >
                                {PRIORITY_LABEL[t.priority]}
                              </Badge>
                            </div>
                            <p className="text-sm font-medium leading-snug">{t.title}</p>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground pt-1.5 border-t border-border/70">
                              <User className="h-3 w-3" />
                              <span className="truncate">{t.assignee}</span>
                              <Clock className="h-3 w-3 ml-auto" />
                              <span>{t.sla}h</span>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-2">
              {filtered.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center gap-3 p-3 rounded-lg border border-border/70 hover:bg-muted/30 cursor-pointer"
                >
                  <div className={`h-2 w-2 rounded-full ${STATUS_COLORS[t.status]}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-muted-foreground">{t.id}</span>
                      <Badge
                        variant={PRIORITY_VARIANT[t.priority]}
                        className="text-[10px]"
                      >
                        {PRIORITY_LABEL[t.priority]}
                      </Badge>
                      <Badge variant="outline" className="text-[10px]">{t.category}</Badge>
                    </div>
                    <p className="text-sm font-medium">{t.title}</p>
                  </div>
                  <div className="text-right text-xs text-muted-foreground">
                    <p>{t.assignee}</p>
                    <p>{formatRelative(t.createdAt)}</p>
                  </div>
                  <Badge variant="muted">
                    {STATUS_LABEL[t.status]}
                  </Badge>
                  <Button variant="ghost" size="icon-sm">
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
