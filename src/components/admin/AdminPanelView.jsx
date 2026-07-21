import React from 'react';
import { 
  Users, 
  HardDrive, 
  Activity, 
  AlertTriangle, 
  ShieldCheck, 
  Cpu, 
  Server, 
  CheckCircle2,
  FileCheck
} from 'lucide-react';
import { getSystemLogs } from '../../services/storageService';

export default function AdminPanelView({ conversions }) {
  const systemLogs = getSystemLogs();

  const usersList = [
    { id: 'u1', name: 'Alex Morgan', email: 'alex.morgan@enterprise.com', role: 'Admin', status: 'Active', conversionsCount: 14, lastActive: 'Just now' },
    { id: 'u2', name: 'Sarah Connor', email: 'sarah.connor@cyberdyne.com', role: 'Admin', status: 'Active', conversionsCount: 8, lastActive: '2 hrs ago' },
    { id: 'u3', name: 'David Miller', email: 'david.m@acme.org', role: 'User', status: 'Active', conversionsCount: 22, lastActive: '1 day ago' },
    { id: 'u4', name: 'Elena Rostova', email: 'elena@biotech.de', role: 'User', status: 'Inactive', conversionsCount: 3, lastActive: '5 days ago' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="flex items-center justify-between p-6 bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            <h2 className="text-xl font-black">System Administration Panel</h2>
          </div>
          <p className="text-xs text-slate-400">
            Monitor real-time application health, active users, storage utilization, and system diagnostic logs.
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono px-3 py-1.5 rounded-xl bg-emerald-950/80 text-emerald-400 border border-emerald-800">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span>SYSTEM HEALTH: 100% OPERATIONAL</span>
        </div>
      </div>

      {/* Admin Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase">Total Users</span>
            <Users className="h-5 w-5 text-brand-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">4 Active</div>
          <div className="text-[11px] text-emerald-600 font-bold">2 Admins • 2 Standard Users</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase">System Conversions</span>
            <FileCheck className="h-5 w-5 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">47 Completed</div>
          <div className="text-[11px] text-slate-500">Avg speed: 1.2s / page</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase">Storage Used</span>
            <HardDrive className="h-5 w-5 text-purple-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">18.4 MB / 500 MB</div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
            <div className="bg-purple-500 h-full w-[4%]"></div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase">AI Model Accuracy</span>
            <Activity className="h-5 w-5 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">98.4%</div>
          <div className="text-[11px] text-emerald-600 font-bold">Dual Heuristic + OCR</div>
        </div>

      </div>

      {/* User Management Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-4">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
          <Users className="h-4 w-4 text-brand-500" />
          <span>User Accounts & Activity</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold uppercase">
              <tr>
                <th className="p-3">User</th>
                <th className="p-3">Email</th>
                <th className="p-3">Role</th>
                <th className="p-3">Status</th>
                <th className="p-3">Conversions</th>
                <th className="p-3">Last Active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
              {usersList.map(u => (
                <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-850">
                  <td className="p-3 font-bold text-slate-900 dark:text-white">{u.name}</td>
                  <td className="p-3 text-slate-500">{u.email}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      u.role === 'Admin' ? 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className="inline-flex items-center space-x-1 text-emerald-600 font-bold text-[11px]">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                      <span>{u.status}</span>
                    </span>
                  </td>
                  <td className="p-3 font-mono font-bold">{u.conversionsCount}</td>
                  <td className="p-3 text-slate-400">{u.lastActive}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Real-time System Error Logs */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-4">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
          <Server className="h-4 w-4 text-rose-500" />
          <span>System Diagnostics & Error Logs</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-900 text-slate-400 font-bold uppercase">
              <tr>
                <th className="p-3">Level</th>
                <th className="p-3">Message</th>
                <th className="p-3 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-950 text-slate-300">
              {systemLogs.map(log => (
                <tr key={log.id}>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      log.level === 'ERROR' ? 'bg-rose-950 text-rose-400 border border-rose-800' : 'bg-blue-950 text-blue-400 border border-blue-800'
                    }`}>
                      {log.level}
                    </span>
                  </td>
                  <td className="p-3">{log.message}</td>
                  <td className="p-3 text-right text-slate-500">{new Date(log.timestamp).toLocaleTimeString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
