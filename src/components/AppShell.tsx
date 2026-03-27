"use client";

import { useState } from "react";
import { Microscope, Lock, UserCheck } from "lucide-react";
import { useAppStore } from "../store/useAppStore";
import { LoginModal } from "./LoginModal";
import { AdminSidebar } from "./AdminSidebar";
import { cn } from "../lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const { isAdmin, view, setView } = useAppStore();

  const handlePatientHistoryClick = () => {
    if (isAdmin) {
      setView(view === "admin" ? "analysis" : "admin");
    } else {
      setIsLoginOpen(true);
    }
  };

  // Specialized Admin Layout
  if (view === "admin") {
    return (
      <div className="h-screen flex bg-slate-50 overflow-hidden font-sans antialiased text-slate-900">
        <AdminSidebar />
        <main className="flex-1 flex flex-col min-w-0 bg-gray-50/50 overflow-y-auto">
          {children}
        </main>
      </div>
    );
  }

  // Standard Analysis Layout
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      <header className="h-16 border-b bg-white flex items-center px-6 justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <Microscope className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold text-primary tracking-tight">
            Pneumonia Detection System
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={handlePatientHistoryClick}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-sm",
              isAdmin 
                ? "bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20" 
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            )}
          >
            {isAdmin ? (
              <>
                <UserCheck className="w-4 h-4" />
                Admin Dashboard
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                Patient History
              </>
            )}
          </button>
          <div className="w-8 h-8 rounded-full bg-gray-200" />
        </div>
      </header>
      <main className="flex-1 flex flex-col">
        {children}
      </main>
      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
      />
    </div>
  );
}
