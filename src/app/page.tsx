"use client";

import { useAppStore } from "../store/useAppStore";
import { UploadZone } from "../components/UploadZone";
import { ResultsPanel } from "../components/ResultsPanel";
import { MedicalViewer } from "../components/MedicalViewer";
import { AdminDashboard } from "../components/AdminDashboard";

export default function Home() {
  const {
    selectedFile,
    setSelectedFile,
    prediction,
    setPrediction,
    isAnalyzing,
    setAnalyzing,
    reset,
    view
  } = useAppStore();

  if (view === 'admin') {
    return <AdminDashboard />;
  }

  const handlePredict = async () => {
    if (!selectedFile) return;

    setAnalyzing(true);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setPrediction({
      prediction: {
        classification: "Pneumonia",
        probability: 0.942,
        confidenceInterval: [0.915, 0.968],
      },
      localization: {
        type: "heatmap",
        affectedLobe: "RLL",
      },
      metadata: {
        processingTime: 242,
        modelVersion: "v2.1.0",
      },
    });
    
    setAnalyzing(false);
  };

  return (
    <div className="p-6 max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-112px)] overflow-hidden">
      {/* Left Column: Viewer & Upload */}
      <div className="lg:col-span-8 flex flex-col gap-6 overflow-hidden">
        {!selectedFile ? (
          <div className="flex-1 medical-card flex items-center justify-center p-12">
            <div className="max-w-md w-full">
              <UploadZone onUpload={setSelectedFile} />
            </div>
          </div>
        ) : (
          <div className="flex-1 medical-card relative">
            <MedicalViewer file={selectedFile} />
            <button 
              onClick={reset}
              className="absolute top-4 right-4 bg-white/80 backdrop-blur border px-3 py-1.5 rounded-md text-sm font-medium hover:bg-white transition-colors z-20"
            >
              New Analysis
            </button>
          </div>
        )}
      </div>

      {/* Right Column: Results & Dashboard */}
      <div className="lg:col-span-4 flex flex-col gap-6 overflow-y-auto pr-2">
        <ResultsPanel 
          result={prediction} 
          isLoading={isAnalyzing}
          onPredict={handlePredict}
        />
      </div>
    </div>
  );
}
