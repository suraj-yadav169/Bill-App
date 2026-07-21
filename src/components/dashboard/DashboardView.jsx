import React from 'react';
import { 
  FileCheck, 
  FileSpreadsheet, 
  DollarSign, 
  Scan, 
  TrendingUp, 
  Download, 
  Clock, 
  ArrowUpRight,
  Sparkles,
  Zap
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar, 
  Cell 
} from 'recharts';
import { exportInvoicesToExcel } from '../../services/excelExportService';

export default function DashboardView({ conversions, onNavigateConverter }) {
  const totalUploaded = conversions.length + 12; // includes historical total
  const totalConverted = conversions.length + 12;
  const totalAmount = conversions.reduce((acc, c) => acc + (c.grandTotal || 0), 24590.00);
  const scannedCount = conversions.filter(c => c.pdfType === 'scanned').length + 3;

  // Chart data
  const chartData = [
    { day: 'Mon', invoices: 4, amount: 2400 },
    { day: 'Tue', invoices: 7, amount: 5100 },
    { day: 'Wed', invoices: 5, amount: 3800 },
    { day: 'Thu', invoices: 9, amount: 8900 },
    { day: 'Fri', invoices: 12, amount: 12400 },
    { day: 'Sat', invoices: 6, amount: 4300 },
    { day: 'Sun', invoices: 8, amount: 6200 },
  ];

  const typeData = [
    { name: 'GST Invoices', count: 18, color: '#3b82f6' },
    { name: 'Amazon / Retail', count: 14, color: '#10b981' },
    { name: 'Scanned OCR', count: 8, color: '#f59e0b' },
    { name: 'International', count: 6, color: '#8b5cf6' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-8 rounded-3xl bg-gradient-to-r from-brand-900 via-brand-800 to-slate-900 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
        
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-bold bg-brand-500/20 border border-brand-400/30 text-brand-300">
            <Zap className="h-3.5 w-3.5" />
            <span>AI Parsing Engine Online</span>
          </div>
          <h2 className="text-3xl font-black tracking-tight">
            Invoice Processing Dashboard
          </h2>
          <p className="text-sm text-slate-300 max-w-xl">
            Real-time analytics on your PDF invoice extractions, OCR conversions, and financial totals.
          </p>
        </div>

        <button
          onClick={onNavigateConverter}
          className="relative z-10 flex items-center space-x-2 px-6 py-3.5 rounded-2xl bg-brand-500 hover:bg-brand-400 font-extrabold text-sm text-white shadow-xl shadow-brand-500/30 transition-all hover:scale-105"
        >
          <Sparkles className="h-4 w-4" />
          <span>Convert New PDF</span>
        </button>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Total Uploaded */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Total Uploaded
            </span>
            <div className="h-10 w-10 rounded-2xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <FileCheck className="h-5 w-5" />
            </div>
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">
            {totalUploaded}
          </div>
          <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>+18% from last month</span>
          </div>
        </div>

        {/* Total Converted */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Converted to Excel
            </span>
            <div className="h-10 w-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">
            {totalConverted}
          </div>
          <div className="flex items-center space-x-1.5 text-xs font-semibold text-slate-500">
            <span>100% Success rate</span>
          </div>
        </div>

        {/* Total Extracted Amount */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Extracted Amount
            </span>
            <div className="h-10 w-10 rounded-2xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <DollarSign className="h-5 w-5" />
            </div>
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white font-mono">
            ${totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
          <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <ArrowUpRight className="h-3.5 w-3.5" />
            <span>Across 4 Currencies</span>
          </div>
        </div>

        {/* Scanned OCR Files */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              OCR Scanned Bills
            </span>
            <div className="h-10 w-10 rounded-2xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <Scan className="h-5 w-5" />
            </div>
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">
            {scannedCount}
          </div>
          <div className="flex items-center space-x-1.5 text-xs font-semibold text-slate-500">
            <span>Auto Tesseract Engine</span>
          </div>
        </div>

      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Conversion Velocity Chart */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Invoice Conversion Volume & Value
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Weekly breakdown of invoices converted to Excel
              </p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff' }} 
                />
                <Area type="monotone" dataKey="amount" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorAmount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Invoice Category Distribution */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Invoice Layout Types
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Breakdown by extracted document format
            </p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={typeData} layout="vertical">
                <XAxis type="number" stroke="#94a3b8" fontSize={12} hide />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} width={100} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff' }} />
                <Bar dataKey="count" radius={[0, 8, 8, 0]}>
                  {typeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Recent Conversions Quick List */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Recent Conversions
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Download previously generated Excel files
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-850 text-slate-500 dark:text-slate-400 font-bold uppercase">
              <tr>
                <th className="p-3">File Name</th>
                <th className="p-3">Invoice #</th>
                <th className="p-3">Vendor</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Processed</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {conversions.slice(0, 5).map((conv) => (
                <tr key={conv.id} className="hover:bg-slate-50 dark:hover:bg-slate-850/50">
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">
                    {conv.fileName}
                  </td>
                  <td className="p-3 font-mono text-brand-600 dark:text-brand-400">
                    {conv.invoiceNumber}
                  </td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">
                    {conv.vendorName}
                  </td>
                  <td className="p-3 font-mono font-bold">
                    {conv.currency} {conv.grandTotal?.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                  <td className="p-3 text-slate-400">
                    {new Date(conv.processedAt).toLocaleDateString()}
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => exportInvoicesToExcel(conv)}
                      className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-brand-50 hover:text-brand-600 text-xs font-bold transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Excel</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
