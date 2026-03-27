"use client";

import { useDropzone } from "react-dropzone";
import { CloudUpload, FileSearch, BadgeCheck, AlertTriangle } from "lucide-react";
import { useState, useCallback } from "react";
import { cn } from "../lib/utils";

interface UploadZoneProps {
  onUpload: (file: File) => void;
}

export function UploadZone({ onUpload }: UploadZoneProps) {
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      // Basic validation
      const validTypes = ["image/jpeg", "image/png", "application/dicom"];
      const isDICOM = file.name.toLowerCase().endsWith(".dcm") || file.name.toLowerCase().endsWith(".dicom");
      
      if (!validTypes.includes(file.type) && !isDICOM) {
        setError("Invalid file format. Please upload JPEG, PNG, or DICOM.");
        return;
      }

      if (file.size > 50 * 1024 * 1024) {
        setError("File size too large. Max 50MB.");
        return;
      }

      setError(null);
      onUpload(file);
    }
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "application/dicom": [".dcm", ".dicom"],
    },
  });

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={cn(
          "border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center transition-all cursor-pointer text-center",
          isDragActive 
            ? "border-primary bg-primary/5 scale-[1.02]" 
            : "border-gray-300 hover:border-primary/50 hover:bg-gray-50",
          error && "border-red-300 bg-red-50"
        )}
      >
        <input {...getInputProps()} />
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
          <CloudUpload className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          {isDragActive ? "Drop files here" : "Upload Medical Imaging"}
        </h3>
        <p className="text-sm text-gray-500 mb-6">
          Drag and drop DICOM, JPEG, or PNG files<br /> (Max 50MB)
        </p>
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <FileSearch className="w-3.5 h-3.5" />
            DICOM Support
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <BadgeCheck className="w-3.5 h-3.5" />
            95% CI Reporting
          </div>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-100 animate-in fade-in slide-in-from-top-1">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}
    </div>
  );
}
