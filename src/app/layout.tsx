import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AppShell } from "../components/AppShell";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Pneumonia Detection System | Clinical Support Tool",
  description: "Advanced AI-powered pneumonia detection and localization for medical imaging.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AppShell>
          {children}
        </AppShell>
      </body>
    </html>
  );
}
