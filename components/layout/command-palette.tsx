"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import type { NavItem } from "./nav-config";

const RECENT_ACTIONS = [
  { label: "Crear nuevo vehículo", action: "/fleet/vehicles" },
  { label: "Generar reporte semanal de flota", action: "/admin/reports" },
  { label: "Abrir wizard de onboarding de conductor", action: "/commercial/onboarding" },
];

export function CommandPalette({
  open,
  onOpenChange,
  items,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  items: NavItem[];
}) {
  const router = useRouter();
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return items.slice(0, 8);
    return items.filter((i) => i.title.toLowerCase().includes(q));
  }, [items, query]);

  const handleSelect = (href: string) => {
    onOpenChange(false);
    setQuery("");
    router.push(href);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0 max-w-xl overflow-hidden">
        <DialogTitle className="sr-only">Paleta de comandos</DialogTitle>
        <div className="flex items-center border-b px-4">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            autoFocus
            placeholder="Buscar módulos, vehículos, conductores, acciones..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex h-12 w-full bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground"
          />
          <kbd className="text-[10px] text-muted-foreground">ESC</kbd>
        </div>
        <div className="max-h-96 overflow-auto scrollbar-thin p-2">
          {filtered.length > 0 ? (
            <div>
              <p className="px-2 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Navegar
              </p>
              {filtered.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.href}
                    onClick={() => handleSelect(item.href)}
                    className="group flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                  >
                    <Icon className="h-4 w-4 text-muted-foreground" />
                    <span className="flex-1 text-left">{item.title}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100" />
                  </button>
                );
              })}
              {!query && (
                <>
                  <p className="px-2 pt-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Acciones rápidas
                  </p>
                  {RECENT_ACTIONS.map((a) => (
                    <button
                      key={a.label}
                      onClick={() => handleSelect(a.action)}
                      className="group flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                    >
                      <Sparkles className="h-4 w-4 text-primary" />
                      <span className="flex-1 text-left">{a.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100" />
                    </button>
                  ))}
                </>
              )}
            </div>
          ) : (
            <div className="py-10 text-center text-sm text-muted-foreground">
              Sin resultados para &quot;{query}&quot;
            </div>
          )}
        </div>
        <div className="flex items-center justify-between border-t bg-muted/30 px-4 py-2 text-[10px] text-muted-foreground">
          <span>Búsqueda FleetOps · Presioná ↵ para seleccionar</span>
          <span className="flex items-center gap-1">
            <Sparkles className="h-3 w-3" /> Potenciado por IA
          </span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
