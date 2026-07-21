import React from 'react';
import { Download, FileSpreadsheet, FileText, RefreshCw, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { exportInvoicesToExcel, exportInvoicesToCsv } from '../../services/excelExportService';

export default function ExportBar({ invoices, onReset }) {
  if (!invoices || invoices.length === 0) return null;

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.8 }
    });
  };

  const handleExportExcel = () => {
    exportInvoicesToExcel(invoices);
    triggerConfetti();
  };

  const handleExportCsv = () => {
    exportInvoicesToCsv(invoices);
    triggerConfetti();
  };

  return (
    <div className="sticky bottom-6 z-30 max-w-4xl mx-auto">
      <div className="glass-panel p-4 rounded-3xl shadow-2xl border border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4 animate-slide-up">
        
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <CheckCircle className="h-6 w-6" />
          </div>
          <div>
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Ready to Export ({invoices.length} Invoice{invoices.length > 1 ? 's' : ''})
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Generate structured .xlsx worksheets with Summary & Line Items sheets.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          
          <button
            onClick={handleExportCsv}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 shadow-sm transition-all"
          >
            <FileText className="h-4 w-4 text-brand-500" />
            <span>Download CSV</span>
          </button>

          <button
            onClick={handleExportExcel}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-2xl text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-lg shadow-emerald-500/25 transition-all hover:scale-105"
          >
            <FileSpreadsheet className="h-4 w-4" />
            <span>Download Excel (.xlsx)</span>
          </button>

          <button
            onClick={onReset}
            className="p-2.5 rounded-2xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Convert New Invoice"
          >
            <RefreshCw className="h-4 w-4" />
          </button>

        </div>

      </div>
    </div>
  );
}
