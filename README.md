# Pneumonia Detection System (PDS)

A high-performance, HIPAA-compliant clinical support dashboard designed for advanced pneumonia detection and localization in medical imaging. Built with modern web technologies, this system provides medical professionals with real-time AI-assisted diagnostics, secure patient history management, and automated reporting.

## Features

- **Advanced Image Analysis**:
  - Drag-and-drop DICOM, JPEG, and PNG upload zone.
  - Interactive Canvas-based medical viewer with zoom, pan, and AI heatmap overlay.
  - Real-time diagnostic confidence intervals and localization data.
- **Clinical Administration Portal**:
  - Secure, gated access for verified administrators.
  - Comprehensive Patient History tabular tracking with live search and status filters.
  - Global system health and diagnostic metrics dashboard.
- **Automated Reporting**:
  - One-click PDF generation for clinical diagnostic reports using jsPDF.
- **Modern Architecture**:
  - Built on Next.js 14 (App Router) for Server/Client component harmony.
  - Zustand for frictionless, global state management.
  - Tailwind CSS with a custom, high-contrast, medical-grade color palette.

## Technology Stack

- **Framework**: [Next.js 14.2](https://nextjs.org/) (React)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Icons**: [Lucide-React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Reporting**: [jsPDF](https://parall.ax/products/jspdf)

## Getting Started

### Prerequisites

- Node.js version 18.x or above
- npm or yarn package manager

### Installation

1. Clone the repository and navigate to the project directory:
   ```bash
   cd "pneumonia detection system"
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000` (or `3001` if port 3000 is in use).

## Usage Guide

### Image Analysis (Standard View)
1. On the main page, drop a chest X-Ray image into the `UploadZone`.
2. Click **Run AI Analysis** to simulate the diagnostic inference.
3. Review the confidence metrics in the `ResultsPanel` and toggle the AI Heatmap in the `MedicalViewer`.
4. Click **Download PDF Report** to export the clinical findings.

### Admin Dashboard (Restricted View)
1. Click the **Patient History** button in the top right header.
2. Enter the clinical credentials:
   - **Username**: `Admin`
   - **Password**: `Admin123`
3. Click **Verify & Grant Access** to enter the dedicated Admin Portal.
4. Navigate the sidebar to view system metrics, search and filter the mock patient database, and manage settings. Return to standard view by clicking **Back to Analysis**.

## Security & Compliance
This application scaffolding is designed with clinical compliance (HIPAA) in mind, utilizing strict client-side role isolation and preparing the architecture for secure, authenticated REST/GraphQL backend integrations.

---
*Disclaimer: This is a front-end UI/UX clinical support tool. AI prediction latency and backend logic are currently mocked for demonstration purposes.*
