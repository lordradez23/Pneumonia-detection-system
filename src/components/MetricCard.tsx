"use client";

import { cn } from "../lib/utils";

interface MetricCardProps {
  label: string;
  value: string;
  type?: "success" | "danger" | "warning" | "neutral";
}

export function MetricCard({ label, value, type = "neutral" }: MetricCardProps) {
  const styles = {
    success: "bg-green-50 text-green-700 border-green-100",
    danger: "bg-red-50 text-red-700 border-red-100",
    warning: "bg-orange-50 text-orange-700 border-orange-100",
    neutral: "bg-gray-50 text-gray-700 border-gray-100",
  };

  const dotStyles = {
    success: "bg-green-500",
    danger: "bg-red-500",
    warning: "bg-orange-500",
    neutral: "bg-gray-400",
  };

  return (
    <div className={cn("p-4 rounded-xl border transition-all", styles[type])}>
      <div className="text-[10px] uppercase tracking-wider font-bold opacity-60 mb-1">
        {label}
      </div>
      <div className="flex items-center gap-2">
        <div className={cn("w-2 h-2 rounded-full", dotStyles[type])} />
        <div className="text-lg font-bold leading-tight truncate">
          {value}
        </div>
      </div>
    </div>
  );
}
