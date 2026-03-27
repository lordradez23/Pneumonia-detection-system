import { Activity as HeartPulse, Stethoscope, BadgeCheck, Download as FileDown, RotateCw, Info } from "lucide-react";
import { MetricCard } from "./MetricCard";
import { ConfidenceGauge } from "./ConfidenceGauge";
import { motion, AnimatePresence } from "framer-motion";
import { generatePneumoniaReport } from "../services/reportService";

interface ResultsPanelProps {
  result: any;
  isLoading: boolean;
  onPredict: () => void;
}

export function ResultsPanel({ result, isLoading, onPredict }: ResultsPanelProps) {
  if (!result && !isLoading) {
    return (
      <div className="medical-card p-8 flex flex-col items-center justify-center text-center space-y-4 min-h-[400px]">
        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center">
          <HeartPulse className="w-8 h-8 text-gray-300" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">No Analysis Background</h3>
          <p className="text-sm text-gray-500 max-w-[240px] mx-auto">
            Upload a chest X-ray to begin the AI-powered pneumonia detection process.
          </p>
        </div>
        <button
          onClick={onPredict}
          className="mt-4 bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-primary-light transition-colors shadow-sm"
        >
          Run Analysis
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="medical-card p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
            Detection Results
          </h3>
          <span className="text-xs font-mono bg-gray-100 text-gray-600 px-2 py-1 rounded">
            v2.1.0
          </span>
        </div>

        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-12 space-y-4"
            >
              <RotateCw className="w-8 h-8 text-primary animate-spin" />
              <p className="text-sm text-gray-500">Processing image through neural network...</p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-6">
                <ConfidenceGauge value={result?.prediction?.probability || 0} />
                <div className="flex-1">
                  <div className="text-3xl font-bold text-gray-900">
                    {(result?.prediction?.probability * 100).toFixed(1)}%
                  </div>
                  <div className="text-sm font-medium text-gray-500">
                    Pneumonia Probability
                  </div>
                  <div className="mt-2 text-xs text-gray-400 flex items-center gap-1">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    95% CI: [{(result?.prediction?.confidenceInterval[0] * 100).toFixed(1)}%, {(result?.prediction?.confidenceInterval[1] * 100).toFixed(1)}%]
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <MetricCard 
                  label="Classification" 
                  value={result?.prediction?.classification || "Normal"} 
                  type={result?.prediction?.classification === "Pneumonia" ? "danger" : "success"}
                />
                <MetricCard 
                  label="Inference Time" 
                  value={`${result?.metadata?.processingTime || 240}ms`} 
                  type="neutral"
                />
              </div>

              <div className="p-4 bg-orange-50 border border-orange-100 rounded-lg flex gap-3">
                <Info className="w-5 h-5 text-orange-500 shrink-0" />
                <div className="text-xs text-orange-700 leading-relaxed">
                  <strong>Clinical Note:</strong> Inflammation localized in the <strong>{result?.localization?.affectedLobe || "RLL"}</strong>. Further radiologist review recommended for diagnostic confirmation.
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!isLoading && result && (
        <div className="flex gap-4">
          <button 
            onClick={() => generatePneumoniaReport(result)}
            className="flex-1 bg-white border border-gray-200 text-gray-700 px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
          >
            <FileDown className="w-4 h-4" />
            Export PDF Report
          </button>
        </div>
      )}
    </div>
  );
}
