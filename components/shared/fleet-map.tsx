"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Truck, MapPin, Navigation, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

type Marker = {
  id: string;
  x: number;
  y: number;
  status: "active" | "idle" | "maintenance" | "alert";
  label?: string;
};

const DEFAULT_MARKERS: Marker[] = [
  { id: "FL-2841", x: 22, y: 30, status: "active", label: "FL-2841" },
  { id: "FL-1209", x: 45, y: 22, status: "active", label: "FL-1209" },
  { id: "FL-3344", x: 60, y: 45, status: "active" },
  { id: "FL-0921", x: 75, y: 60, status: "alert", label: "FL-0921" },
  { id: "FL-1180", x: 35, y: 65, status: "idle" },
  { id: "FL-7711", x: 82, y: 35, status: "active" },
  { id: "FL-4488", x: 15, y: 75, status: "maintenance", label: "FL-4488" },
  { id: "FL-2200", x: 55, y: 78, status: "active" },
  { id: "FL-9912", x: 88, y: 20, status: "idle" },
  { id: "FL-3001", x: 28, y: 50, status: "active" },
];

const STATUS_STYLES = {
  active: { color: "bg-success", ring: "bg-success/30", icon: Truck },
  idle: { color: "bg-muted-foreground", ring: "bg-muted-foreground/20", icon: MapPin },
  maintenance: { color: "bg-warning", ring: "bg-warning/30", icon: Wrench },
  alert: { color: "bg-destructive", ring: "bg-destructive/30", icon: Navigation },
};

export function FleetMap({
  markers = DEFAULT_MARKERS,
  height = 460,
  showLegend = true,
  showRoutes = true,
}: {
  markers?: Marker[];
  height?: number;
  showLegend?: boolean;
  showRoutes?: boolean;
}) {
  return (
    <div
      className="relative w-full overflow-hidden rounded-xl border border-border bg-gradient-to-br from-muted/40 via-background to-info/5"
      style={{ height }}
    >
      {/* Grid background */}
      <div className="absolute inset-0 dot-bg opacity-60" />

      {/* Topographic lines */}
      <svg
        className="absolute inset-0 h-full w-full opacity-30"
        viewBox="0 0 1000 600"
        preserveAspectRatio="none"
      >
        <defs>
          <radialGradient id="map-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.15" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <circle cx="500" cy="300" r="300" fill="url(#map-glow)" />
        {/* Curvy lines as fake roads */}
        <path
          d="M0 250 C 200 200, 400 350, 600 280 S 1000 220, 1100 280"
          stroke="hsl(var(--border))"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M0 400 C 250 350, 500 450, 750 400 S 1000 350, 1100 400"
          stroke="hsl(var(--border))"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M200 0 C 250 200, 350 400, 280 600"
          stroke="hsl(var(--border))"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M700 0 C 750 200, 650 400, 720 600"
          stroke="hsl(var(--border))"
          strokeWidth="1.5"
          fill="none"
        />
        {showRoutes && (
          <>
            <path
              d="M220 180 Q 350 100 450 130 T 600 270"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              strokeDasharray="6 4"
              fill="none"
            />
            <path
              d="M280 300 Q 400 350 600 270 T 750 360"
              stroke="hsl(var(--info))"
              strokeWidth="2"
              strokeDasharray="6 4"
              fill="none"
            />
          </>
        )}
      </svg>

      {/* Markers */}
      {markers.map((m, i) => {
        const s = STATUS_STYLES[m.status];
        const Icon = s.icon;
        return (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04, duration: 0.4 }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${m.x}%`, top: `${m.y}%` }}
          >
            <div className="relative">
              <div
                className={cn(
                  "absolute inset-0 -m-2 rounded-full animate-pulse-ring",
                  s.ring
                )}
              />
              <div
                className={cn(
                  "relative flex h-7 w-7 items-center justify-center rounded-full shadow-glow ring-2 ring-background",
                  s.color
                )}
              >
                <Icon className="h-3.5 w-3.5 text-white" />
              </div>
              {m.label && (
                <div className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-card px-2 py-0.5 text-[10px] font-semibold shadow-soft">
                  {m.label}
                </div>
              )}
            </div>
          </motion.div>
        );
      })}

      {/* Legend */}
      {showLegend && (
        <div className="absolute bottom-4 left-4 rounded-lg border border-border bg-card/90 backdrop-blur p-3 shadow-soft text-xs">
          <p className="font-semibold mb-2">Estado de flota</p>
          <div className="space-y-1.5">
            {[
              { color: "bg-success", label: "Activo (213)" },
              { color: "bg-muted-foreground", label: "Inactivo (47)" },
              { color: "bg-warning", label: "Mantenimiento (28)" },
              { color: "bg-destructive", label: "Alertas (6)" },
            ].map((l) => (
              <div key={l.label} className="flex items-center gap-2">
                <span className={cn("h-2 w-2 rounded-full", l.color)} />
                <span className="text-muted-foreground">{l.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-1.5 rounded-lg border border-border bg-card/90 backdrop-blur p-1.5 shadow-soft">
        <button className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-muted text-sm">
          +
        </button>
        <button className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-muted text-sm">
          −
        </button>
      </div>
    </div>
  );
}
