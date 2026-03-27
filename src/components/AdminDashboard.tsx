"use client";

import { useAppStore } from "../store/useAppStore";
import { 
  Users, 
  Search, 
  Filter, 
  ArrowUpRight, 
  MoreHorizontal, 
  TrendingUp, 
  AlertCircle,
  Clock,
  CheckCircle2,
  FileText,
  Settings
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const MOCK_PATIENTS = [
  { id: "P-1024", name: "John Doe", age: 45, lastScan: "2024-03-26", diagnosis: "Normal", status: "Closed" },
  { id: "P-2051", name: "Jane Smith", age: 32, lastScan: "2024-03-27", diagnosis: "Pneumonia (Probable)", status: "Active" },
  { id: "P-3082", name: "Robert Wilson", age: 58, lastScan: "2024-03-25", diagnosis: "Minimal Inflammation", status: "Review" },
  { id: "P-4019", name: "Emily Brown", age: 29, lastScan: "2024-03-27", diagnosis: "Normal", status: "Closed" },
];

export function AdminDashboard() {
  const { adminTab } = useAppStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string | null>(null);

  const filteredPatients = MOCK_PATIENTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = statusFilter ? p.status === statusFilter : true;
    return matchesSearch && matchesFilter;
  });

  const handlePatientAction = (patientName: string) => {
    alert(`Opening clinical details for patient: ${patientName}`);
  };

  return (
    <div className="flex-1 p-8 overflow-y-auto">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="flex items-center justify-between bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Clinical Administration</h1>
            <p className="text-gray-500 text-sm mt-1">Global oversight and patient diagnostic history logs.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-xs font-bold text-emerald-600 uppercase tracking-widest">System Health</div>
              <div className="text-sm font-semibold text-gray-900">All Nodes Operational</div>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        </div>

        {/* Dynamic Content based on generic Tab */}
        {adminTab === 'admin' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <MetricBlock label="Total Patients" value="1,280" icon={<Users className="w-5 h-5" />} trend="+4.2%" />
            <MetricBlock label="Active Cases" value="42" icon={<Clock className="w-5 h-5" />} color="bg-orange-50 text-orange-600" />
            <MetricBlock label="Avg. Confidence" value="94.8%" icon={<CheckCircle2 className="w-5 h-5" />} color="bg-green-50 text-green-600" />
            <MetricBlock label="Flagged for Review" value="8" icon={<AlertCircle className="w-5 h-5" />} color="bg-red-50 text-red-600" />
          </div>
        )}

        {adminTab === 'reports' && (
          <div className="bg-white p-12 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center text-gray-500">
            <FileText className="w-12 h-12 text-gray-300 mb-4" />
            <h3 className="font-bold text-gray-900">No Reports Generated Today</h3>
            <p className="text-sm mt-1">Check back later or manually generate a report from the patient history.</p>
          </div>
        )}

        {adminTab === 'settings' && (
          <div className="bg-white p-12 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center text-gray-500">
            <Settings className="w-12 h-12 text-gray-300 mb-4" />
            <h3 className="font-bold text-gray-900">System Settings</h3>
            <p className="text-sm mt-1">Role-based access control and system preferences are optimally configured.</p>
          </div>
        )}

        {/* Patient Table (Shown in Dashboard & Patients tab) */}
        {(adminTab === 'admin' || adminTab === 'patients') && (
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 border-b flex items-center justify-between bg-gray-50/50">
            <h2 className="font-bold text-gray-900">Patient History</h2>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search ID/Name..." 
                  className="pl-9 pr-4 py-1.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/10 transition-shadow"
                />
              </div>
              <button 
                onClick={() => setStatusFilter(statusFilter === 'Active' ? null : 'Active')}
                className={`flex items-center gap-2 px-3 py-1.5 border rounded-lg transition-colors text-sm font-medium ${
                  statusFilter === 'Active' ? 'bg-orange-50 text-orange-600 border-orange-200' : 'border-gray-200 hover:bg-gray-100 text-gray-600'
                }`}
              >
                <Filter className="w-4 h-4" />
                {statusFilter ? 'Active Only' : 'Filter Active'}
              </button>
            </div>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs font-bold uppercase tracking-wider text-gray-400 border-b bg-white">
                <th className="px-6 py-4">Patient ID</th>
                <th className="px-6 py-4">Full Name</th>
                <th className="px-6 py-4">Last Scan</th>
                <th className="px-6 py-4">Diagnosis</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredPatients.map((patient, idx) => (
                <motion.tr 
                  key={patient.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="text-sm hover:bg-gray-50 transition-colors group"
                >
                  <td className="px-6 py-4 font-mono font-medium text-primary">{patient.id}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{patient.name} <span className="text-gray-400 font-normal">({patient.age})</span></td>
                  <td className="px-6 py-4 text-gray-500">{patient.lastScan}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-md text-xs font-medium ${
                      patient.diagnosis.includes('Pneumonia') ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'
                    }`}>
                      {patient.diagnosis}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-1.5">
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        patient.status === 'Active' ? 'bg-orange-500 animate-pulse' : 
                        patient.status === 'Review' ? 'bg-blue-500' : 'bg-gray-300'
                      }`} />
                      {patient.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => handlePatientAction(patient.name)}
                      title="View Clinical Details"
                      className="p-1 hover:bg-white border border-transparent hover:border-gray-200 rounded transition-all"
                    >
                      <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-primary" />
                    </button>
                  </td>
                </motion.tr>
              ))}
              {filteredPatients.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                    No matching patients found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <div className="p-4 border-t bg-gray-50/50 flex items-center justify-center text-xs text-gray-500">
            Showing {filteredPatients.length} of {MOCK_PATIENTS.length} matching patients
          </div>
        </div>
        )}
      </div>
    </div>
  );
}

function MetricBlock({ label, value, icon, trend, color = "bg-primary/5 text-primary" }: any) {
  return (
    <div className="bg-white p-6 border border-gray-100 rounded-2xl shadow-sm space-y-3">
      <div className="flex items-center justify-between">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          {icon}
        </div>
        {trend && (
          <div className="flex items-center gap-0.5 text-green-600 text-xs font-bold">
            <TrendingUp className="w-3 h-3" />
            {trend}
          </div>
        )}
      </div>
      <div>
        <div className="text-2xl font-bold text-gray-900 tracking-tight">{value}</div>
        <div className="text-xs font-medium text-gray-400 uppercase tracking-widest">{label}</div>
      </div>
    </div>
  );
}
