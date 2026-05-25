import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number, currency: string = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number, opts?: Intl.NumberFormatOptions) {
  return new Intl.NumberFormat("en-US", opts).format(value);
}

export function formatPercent(value: number, decimals: number = 1) {
  return `${value.toFixed(decimals)}%`;
}

export function formatDate(date: string | Date, opts?: Intl.DateTimeFormatOptions) {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    ...opts,
  }).format(d);
}

export function formatRelative(date: string | Date) {
  const d = typeof date === "string" ? new Date(date) : date;
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return "Just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return formatDate(d);
}

export function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function statusColor(status: string) {
  const map: Record<string, string> = {
    active: "success",
    available: "success",
    operational: "success",
    paid: "success",
    completed: "success",
    resolved: "success",
    online: "success",
    healthy: "success",
    rented: "info",
    "in-progress": "info",
    pending: "warning",
    maintenance: "warning",
    late: "warning",
    warning: "warning",
    overdue: "destructive",
    inactive: "destructive",
    "out-of-service": "destructive",
    critical: "destructive",
    suspended: "destructive",
    offline: "muted",
  };
  return map[status.toLowerCase()] ?? "muted";
}
