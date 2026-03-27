"use client";

import { motion } from "framer-motion";

interface ConfidenceGaugeProps {
  value: number; // 0-1
}

export function ConfidenceGauge({ value }: ConfidenceGaugeProps) {
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - value * circumference;

  const getColor = (v: number) => {
    if (v < 0.3) return "#2E7D32"; // Success/Normal
    if (v < 0.7) return "#F57C00"; // Warning
    return "#D32F2F"; // Danger/Pneumonia
  };

  return (
    <div className="relative w-20 h-20 flex items-center justify-center">
      <svg className="w-full h-full -rotate-90">
        {/* Background Track */}
        <circle
          cx="40"
          cy="40"
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth="6"
          className="text-gray-100"
        />
        {/* Progress Bar */}
        <motion.circle
          cx="40"
          cy="40"
          r={radius}
          fill="transparent"
          stroke={getColor(value)}
          strokeWidth="6"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: getColor(value) }} />
      </div>
    </div>
  );
}
