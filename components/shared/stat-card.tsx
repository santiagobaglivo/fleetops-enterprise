"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

type Tone = "default" | "primary" | "success" | "warning" | "destructive" | "info";

const toneStyles: Record<Tone, { iconBg: string; iconColor: string; glow: string }> = {
  default: {
    iconBg: "bg-muted",
    iconColor: "text-foreground",
    glow: "",
  },
  primary: {
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    glow: "before:bg-primary/5",
  },
  success: {
    iconBg: "bg-success/10",
    iconColor: "text-success",
    glow: "before:bg-success/5",
  },
  warning: {
    iconBg: "bg-warning/10",
    iconColor: "text-warning",
    glow: "before:bg-warning/5",
  },
  destructive: {
    iconBg: "bg-destructive/10",
    iconColor: "text-destructive",
    glow: "before:bg-destructive/5",
  },
  info: {
    iconBg: "bg-info/10",
    iconColor: "text-info",
    glow: "before:bg-info/5",
  },
};

export function StatCard({
  label,
  value,
  subtext,
  trend,
  icon: Icon,
  tone = "default",
  delay = 0,
  sparkline,
}: {
  label: string;
  value: string | number;
  subtext?: string;
  trend?: { value: number; label?: string; positive?: boolean };
  icon?: LucideIcon;
  tone?: Tone;
  delay?: number;
  sparkline?: React.ReactNode;
}) {
  const t = toneStyles[tone];
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.45, ease: "easeOut" }}
    >
      <Card
        className={cn(
          "relative overflow-hidden p-5 group hover:shadow-elevated transition-shadow",
          "before:absolute before:-top-12 before:-right-12 before:h-32 before:w-32 before:rounded-full before:opacity-50 before:blur-2xl",
          t.glow
        )}
      >
        <div className="relative flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              {label}
            </p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-semibold tracking-tight">{value}</span>
              {trend && (
                <span
                  className={cn(
                    "inline-flex items-center text-xs font-medium",
                    trend.positive ?? trend.value >= 0
                      ? "text-success"
                      : "text-destructive"
                  )}
                >
                  {(trend.positive ?? trend.value >= 0) ? (
                    <ArrowUpRight className="h-3 w-3" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3" />
                  )}
                  {Math.abs(trend.value)}%
                </span>
              )}
            </div>
            {subtext && (
              <p className="mt-1 text-xs text-muted-foreground">{subtext}</p>
            )}
          </div>
          {Icon && (
            <div
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-lg shrink-0",
                t.iconBg
              )}
            >
              <Icon className={cn("h-5 w-5", t.iconColor)} />
            </div>
          )}
        </div>
        {sparkline && <div className="relative mt-3 -mx-1">{sparkline}</div>}
      </Card>
    </motion.div>
  );
}
