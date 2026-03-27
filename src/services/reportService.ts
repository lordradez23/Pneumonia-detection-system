"use client";

import jsPDF from "jspdf";
import { format } from "date-fns";

export async function generatePneumoniaReport(data: any, originalImage?: string) {
  const doc = new jsPDF();
  const timestamp = format(new Date(), "yyyy-MM-dd HH:mm:ss");

  // Header
  doc.setFillColor(15, 92, 107); // Primary color
  doc.rect(0, 0, 210, 40, "F");
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("Pneumonia Detection Report", 20, 25);
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`Generated on: ${timestamp}`, 140, 25);

  // Patient Info (Mock)
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Analysis Summary", 20, 55);
  
  doc.setLineWidth(0.5);
  doc.line(20, 58, 190, 58);

  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  const margin = 20;
  let y = 70;

  const rows = [
    ["Classification:", data.prediction.classification],
    ["Probability:", `${(data.prediction.probability * 100).toFixed(1)}%`],
    ["Confidence Interval:", `[${(data.prediction.confidenceInterval[0] * 100).toFixed(1)}%, ${(data.prediction.confidenceInterval[1] * 100).toFixed(1)}%]`],
    ["Localized Area:", data.localization.affectedLobe || "N/A"],
    ["Processing Time:", `${data.metadata.processingTime}ms`],
    ["Model Version:", data.metadata.modelVersion],
  ];

  rows.forEach(([label, value]) => {
    doc.setFont("helvetica", "bold");
    doc.text(label, margin, y);
    doc.setFont("helvetica", "normal");
    doc.text(value, margin + 50, y);
    y += 10;
  });

  // Clinical Notes
  y += 10;
  doc.setFont("helvetica", "bold");
  doc.text("Clinical Findings & Recommendations:", margin, y);
  y += 7;
  doc.setFont("helvetica", "normal");
  const notes = "The AI model has detected high-probability indicators of inflammatory consolidation in the specified lobe. This tool is for clinical decision support and should be verified by a licensed radiologist. Immediate follow-up or additional CT imaging may be indicated depending on patient symptoms.";
  const splitNotes = doc.splitTextToSize(notes, 170);
  doc.text(splitNotes, margin, y);

  // Footer
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text("CONFIDENTIAL MEDICAL RECORD - HIPAA COMPLIANT SYSTEM", 105, 285, { align: "center" });

  doc.save(`Pneumonia_Report_${data.metadata.modelVersion}_${format(new Date(), "yyyyMMdd")}.pdf`);
}
