import { create } from "zustand";

interface PredictionResult {
  prediction: {
    classification: "Pneumonia" | "Normal" | "Inconclusive";
    probability: number;
    confidenceInterval: [number, number];
  };
  localization: {
    type: "boundingBox" | "segmentationMask" | "heatmap";
    affectedLobe?: string;
  };
  metadata: {
    processingTime: number;
    modelVersion: string;
  };
}

interface AppState {
  selectedFile: File | null;
  prediction: PredictionResult | null;
  isAnalyzing: boolean;
  isAdmin: boolean;
  view: 'analysis' | 'admin';
  adminTab: 'admin' | 'patients' | 'reports' | 'settings';
  viewerSettings: {
    zoom: number;
    pan: { x: number; y: number };
    windowLevel: { window: number; level: number };
    showHeatmap: boolean;
  };
  
  // Actions
  setSelectedFile: (file: File | null) => void;
  setPrediction: (prediction: PredictionResult | null) => void;
  setAnalyzing: (isAnalyzing: boolean) => void;
  setAdmin: (isAdmin: boolean) => void;
  setView: (view: 'analysis' | 'admin') => void;
  setAdminTab: (tab: 'admin' | 'patients' | 'reports' | 'settings') => void;
  updateViewerSettings: (settings: Partial<AppState["viewerSettings"]>) => void;
  reset: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  selectedFile: null,
  prediction: null,
  isAnalyzing: false,
  isAdmin: false,
  view: 'analysis',
  adminTab: 'admin',
  viewerSettings: {
    zoom: 1,
    pan: { x: 0, y: 0 },
    windowLevel: { window: 400, level: 40 }, // Default soft tissue
    showHeatmap: true,
  },

  setSelectedFile: (file) => set({ selectedFile: file, prediction: null }),
  setPrediction: (prediction) => set({ prediction }),
  setAnalyzing: (isAnalyzing) => set({ isAnalyzing }),
  setAdmin: (isAdmin) => set({ isAdmin }),
  setView: (view) => set({ view }),
  setAdminTab: (adminTab) => set({ adminTab }),
  updateViewerSettings: (settings) => 
    set((state) => ({ 
      viewerSettings: { ...state.viewerSettings, ...settings } 
    })),
  reset: () => set({ selectedFile: null, prediction: null, isAnalyzing: false, view: 'analysis' }),
}));
