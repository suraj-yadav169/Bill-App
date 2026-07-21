import React from 'react';
import { Loader2, CheckCircle, Cpu, Scan, FileSearch, Sparkles } from 'lucide-react';

export default function ProcessingProgress({ currentFileIndex, totalFiles, progressState }) {
  const percent = progressState?.percent || 0;
  const message = progressState?.message || 'Processing PDF document...';
  const step = progressState?.step || 'loading';

  const steps = [
    { id: 'loading', label: 'PDF Reading', icon: FileSearch },
    { id: 'ocr', label: 'OCR Scanned Check', icon: Scan },
    { id: 'ai', label: 'AI Structured Extraction', icon: Cpu },
    { id: 'complete', label: 'Ready for Preview', icon: CheckCircle }
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-xl max-w-2xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center justify-center p-2 rounded-xl bg-brand-100 dark:bg-brand-950 text-brand-600 dark:text-brand-400">
              <Sparkles className="h-5 w-5 animate-spin" />
            </span>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              AI Processing Invoice {currentFileIndex + 1} of {totalFiles}
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Analyzing layout, performing table detection, and extracting fields...
          </p>
        </div>
        <span className="text-2xl font-black text-brand-600 dark:text-brand-400">
          {percent}%
        </span>
      </div>

      {/* Main Progress Bar */}
      <div className="space-y-2">
        <div className="h-3.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-200/50 dark:border-slate-700/50">
          <div
            className="h-full bg-gradient-to-r from-brand-500 via-blue-500 to-indigo-600 rounded-full transition-all duration-300 shadow-md shadow-brand-500/30"
            style={{ width: `${percent}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
          <span>{message}</span>
          <span>Please wait...</span>
        </div>
      </div>

      {/* Step Indicators */}
      <div className="grid grid-cols-4 gap-2 pt-2">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          const isDone = percent >= ((idx + 1) * 25);
          const isCurrent = step === s.id || (percent >= idx * 25 && percent < (idx + 1) * 25);

          return (
            <div
              key={s.id}
              className={`flex flex-col items-center p-3 rounded-2xl border text-center transition-all ${
                isCurrent
                  ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300 font-bold scale-[1.02]'
                  : isDone
                  ? 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/40 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400'
                  : 'border-slate-200 dark:border-slate-800 text-slate-400 opacity-60'
              }`}
            >
              <div className="h-8 w-8 rounded-xl flex items-center justify-center mb-1.5">
                {isCurrent ? (
                  <Loader2 className="h-5 w-5 animate-spin text-brand-600 dark:text-brand-400" />
                ) : (
                  <Icon className="h-5 w-5" />
                )}
              </div>
              <span className="text-[10px] uppercase font-extrabold tracking-wider">{s.label}</span>
            </div>
          );
        })}
      </div>

    </div>
  );
}
