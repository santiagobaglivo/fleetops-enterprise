"use client";

import { cn } from "@/lib/utils";

export function Heatmap({
  data,
  rows,
  cols,
  max = 100,
  label = "Activity",
}: {
  data: number[][];
  rows: string[];
  cols: string[];
  max?: number;
  label?: string;
}) {
  const colorFor = (v: number) => {
    const ratio = Math.min(1, v / max);
    if (ratio === 0) return "bg-muted/40";
    if (ratio < 0.2) return "bg-primary/15";
    if (ratio < 0.4) return "bg-primary/30";
    if (ratio < 0.6) return "bg-primary/50";
    if (ratio < 0.8) return "bg-primary/70";
    return "bg-primary";
  };

  return (
    <div>
      <div className="flex items-end gap-1 mb-3">
        <span className="text-xs font-medium text-muted-foreground">{label}</span>
      </div>
      <div className="overflow-x-auto scrollbar-thin">
        <div className="inline-block min-w-full">
          <div className="flex">
            <div className="w-12 shrink-0" />
            <div className="flex flex-1 gap-1">
              {cols.map((c) => (
                <div
                  key={c}
                  className="flex-1 text-center text-[10px] text-muted-foreground"
                >
                  {c}
                </div>
              ))}
            </div>
          </div>
          {rows.map((row, ri) => (
            <div key={row} className="flex items-center mt-1">
              <div className="w-12 shrink-0 text-[10px] text-muted-foreground pr-2 text-right">
                {row}
              </div>
              <div className="flex flex-1 gap-1">
                {cols.map((_, ci) => {
                  const v = data[ri]?.[ci] ?? 0;
                  return (
                    <div
                      key={ci}
                      title={`${row} · ${cols[ci]} · ${v}`}
                      className={cn(
                        "flex-1 h-7 rounded transition-transform hover:scale-110 cursor-pointer",
                        colorFor(v)
                      )}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-end gap-1.5 text-[10px] text-muted-foreground">
        <span>Less</span>
        {[0.15, 0.3, 0.5, 0.7, 0.95].map((r) => (
          <div
            key={r}
            className={cn("h-2.5 w-2.5 rounded-sm", colorFor(r * max))}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
