"use client";

import { useEffect, useRef, useState } from "react";
import { SearchCode, SearchCheck, RotateCcw, BoxSelect } from "lucide-react";
import { useAppStore } from "../store/useAppStore";
import { cn } from "../lib/utils";

interface MedicalViewerProps {
  file: File;
}

export function MedicalViewer({ file }: MedicalViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const { viewerSettings, updateViewerSettings, prediction } = useAppStore();

  useEffect(() => {
    const url = URL.createObjectURL(file);
    setImageUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  useEffect(() => {
    if (!imageUrl || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.src = imageUrl;
    img.onload = () => {
      // Basic rendering logic for non-DICOM (DICOM will use Cornerstone)
      const containerWidth = containerRef.current?.clientWidth || 800;
      const containerHeight = containerRef.current?.clientHeight || 600;
      
      canvas.width = containerWidth;
      canvas.height = containerHeight;

      const scale = Math.min(
        containerWidth / img.width,
        containerHeight / img.height
      ) * viewerSettings.zoom;

      const dx = (containerWidth - img.width * scale) / 2 + viewerSettings.pan.x;
      const dy = (containerHeight - img.height * scale) / 2 + viewerSettings.pan.y;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw Image
      ctx.drawImage(img, dx, dy, img.width * scale, img.height * scale);

      // Draw Heatmap Overlay if enabled and prediction exists
      if (viewerSettings.showHeatmap && prediction) {
        ctx.fillStyle = "rgba(255, 0, 0, 0.3)";
        // Mock heatmap localization (e.g. right lower lobe)
        const rectWidth = (img.width * scale) * 0.3;
        const rectHeight = (img.height * scale) * 0.3;
        ctx.fillRect(dx + (img.width * scale) * 0.5, dy + (img.height * scale) * 0.5, rectWidth, rectHeight);
      }
    };
  }, [imageUrl, viewerSettings, prediction]);

  const handleZoom = (delta: number) => {
    updateViewerSettings({ zoom: Math.max(0.5, Math.min(4, viewerSettings.zoom + delta)) });
  };

  const resetView = () => {
    updateViewerSettings({ zoom: 1, pan: { x: 0, y: 0 } });
  };

  return (
    <div className="flex flex-col h-full bg-black relative overflow-hidden group">
      {/* Viewer Toolbar */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-1 p-1 bg-black/60 backdrop-blur-md rounded-lg border border-white/10 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          onClick={() => handleZoom(0.1)}
          className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-md transition-colors"
          title="Zoom In"
        >
          <SearchCode className="w-4 h-4" />
        </button>
        <button 
          onClick={() => handleZoom(-0.1)}
          className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-md transition-colors"
          title="Zoom Out"
        >
          <SearchCheck className="w-4 h-4" />
        </button>
        <div className="w-px h-4 bg-white/20 mx-1" />
        <button 
          onClick={resetView}
          className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-md transition-colors"
          title="Reset View"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
        <button 
          onClick={() => updateViewerSettings({ showHeatmap: !viewerSettings.showHeatmap })}
          className={cn(
            "p-2 rounded-md transition-colors",
            viewerSettings.showHeatmap ? "text-primary bg-primary/20" : "text-white/80 hover:text-white hover:bg-white/10"
          )}
          title="Toggle Heatmap"
        >
          <BoxSelect className="w-4 h-4" />
        </button>
      </div>

      {/* Main Canvas Area */}
      <div ref={containerRef} className="flex-1 cursor-move">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* Viewer Status Overlay */}
      <div className="absolute bottom-4 left-4 flex flex-col gap-1 pointer-events-none">
        <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
          Viewer Context
        </div>
        <div className="text-xs font-mono text-white/60">
          Zoom: {(viewerSettings.zoom * 100).toFixed(0)}% | WL: {viewerSettings.windowLevel.level} WW: {viewerSettings.windowLevel.window}
        </div>
      </div>
    </div>
  );
}
