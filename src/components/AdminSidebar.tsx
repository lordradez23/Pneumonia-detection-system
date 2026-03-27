"use client";

import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Settings, 
  ShieldCheck, 
  LogOut,
  AppWindow,
  Microscope
} from "lucide-react";
import { useAppStore } from "../store/useAppStore";
import { cn } from "../lib/utils";

export function AdminSidebar() {
  const { view, setView, setAdmin, adminTab, setAdminTab } = useAppStore();

  const navItems = [
    { id: 'admin', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'patients', label: 'Patients', icon: Users },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-full text-slate-300">
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <Microscope className="w-5 h-5" />
          </div>
          <h2 className="font-bold text-white tracking-tight">Admin Portal</h2>
        </div>
        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
          Clinical Support v2.1
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-600 mb-4 px-2">
          Management
        </div>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setView('admin');
              setAdminTab(item.id as any);
            }}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group",
              adminTab === item.id 
                ? "bg-primary text-white shadow-lg shadow-primary/20" 
                : "hover:bg-slate-800 hover:text-white"
            )}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </button>
        ))}

        <div className="pt-6">
          <div className="text-[10px] font-bold uppercase tracking-widest text-slate-600 mb-4 px-2">
            Systems
          </div>
          <button
            onClick={() => setView('analysis')}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all hover:bg-slate-800 hover:text-white group"
          >
            <AppWindow className="w-4 h-4 text-emerald-500" />
            Back to Analysis
            <div className={`ml-auto w-1.5 h-1.5 bg-emerald-500 rounded-full ${view === 'analysis' ? 'opacity-100' : 'opacity-0'}`} />
          </button>
        </div>
      </nav>

      <div className="p-4 mt-auto border-t border-slate-800">
        <div className="bg-slate-800/50 rounded-2xl p-4 mb-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-primary" />
            </div>
            <div className="text-xs">
              <div className="text-white font-bold">Admin User</div>
              <div className="text-slate-500">Verified Surgeon</div>
            </div>
          </div>
          <button 
            onClick={() => { setAdmin(false); setView('analysis'); }}
            className="w-full flex items-center justify-center gap-2 py-2 text-xs font-bold text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Terminate Session
          </button>
        </div>
      </div>
    </div>
  );
}
