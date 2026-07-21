import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, Trash2, AlertCircle, CheckCircle2, FilePlus, Sparkles } from 'lucide-react';
import { validatePdfFile } from '../../services/pdfService';
import { generateSampleInvoicePdf } from '../../services/sampleInvoiceGenerator';

export default function Dropzone({ files, setFiles, onStartProcessing, isProcessing }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const fileInputRef = useRef(null);

  const handleFilesAdded = (newFileList) => {
    setErrorMsg(null);
    const validFiles = [];

    Array.from(newFileList).forEach(file => {
      const validation = validatePdfFile(file);
      if (!validation.valid) {
        setErrorMsg(validation.error);
      } else {
        // Prevent duplicate file addition
        if (!files.some(f => f.name === file.name && f.size === file.size)) {
          validFiles.push(file);
        }
      }
    });

    if (validFiles.length > 0) {
      setFiles(prev => [...prev, ...validFiles]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFilesAdded(e.dataTransfer.files);
    }
  };

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleGenerateSample = (type) => {
    const sampleFile = generateSampleInvoicePdf(type);
    handleFilesAdded([sampleFile]);
  };

  return (
    <div className="space-y-6">
      
      {/* Drag and Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative cursor-pointer rounded-3xl border-2 border-dashed p-8 md:p-12 text-center transition-all duration-300 ${
          isDragOver
            ? 'border-brand-500 bg-brand-50/80 dark:bg-brand-950/40 scale-[1.01]'
            : 'border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-900/60 hover:border-brand-400 dark:hover:border-brand-500 hover:bg-slate-50 dark:hover:bg-slate-850'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          multiple
          className="hidden"
          onChange={(e) => handleFilesAdded(e.target.files)}
        />

        <div className="mx-auto h-20 w-20 mb-4 rounded-3xl bg-gradient-to-tr from-brand-600 to-blue-400 flex items-center justify-center shadow-xl shadow-brand-500/20 text-white animate-float">
          <UploadCloud className="h-10 w-10" />
        </div>

        <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Drag & Drop Invoice PDFs Here
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 max-w-md mx-auto">
          Upload single or multiple PDF invoices. Supports text-based & scanned invoices (Auto OCR + AI Extraction).
        </p>

        <div className="mt-4 inline-flex items-center space-x-2 text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
          <span>Supported: PDF Only</span>
          <span>•</span>
          <span>Max file size: 20 MB</span>
        </div>
      </div>

      {/* Error Alert */}
      {errorMsg && (
        <div className="flex items-center space-x-3 p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 animate-shake">
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          <span className="text-xs font-semibold">{errorMsg}</span>
        </div>
      )}

      {/* Sample Invoice Generator Bar for instant testing */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-brand-50/60 dark:bg-brand-950/40 border border-brand-200/80 dark:border-brand-800/80">
        <div className="flex items-center space-x-2 text-xs font-bold text-brand-900 dark:text-brand-200">
          <Sparkles className="h-4 w-4 text-brand-600 dark:text-brand-400" />
          <span>Don't have a PDF ready? Load sample invoices for instant testing:</span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); handleGenerateSample('gst'); }}
            className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-brand-700 dark:text-brand-300 rounded-xl border border-brand-200 dark:border-brand-800 shadow-sm transition-all"
          >
            <FilePlus className="h-3.5 w-3.5" />
            <span>GST Invoice</span>
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); handleGenerateSample('amazon'); }}
            className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-brand-700 dark:text-brand-300 rounded-xl border border-brand-200 dark:border-brand-800 shadow-sm transition-all"
          >
            <FilePlus className="h-3.5 w-3.5" />
            <span>Amazon Invoice</span>
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); handleGenerateSample('scanned'); }}
            className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-brand-700 dark:text-brand-300 rounded-xl border border-brand-200 dark:border-brand-800 shadow-sm transition-all"
          >
            <FilePlus className="h-3.5 w-3.5" />
            <span>Scanned Bill</span>
          </button>
        </div>
      </div>

      {/* Selected Files List & Action Button */}
      {files.length > 0 && (
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">
              Uploaded Files ({files.length})
            </h4>
            <button
              onClick={() => setFiles([])}
              className="text-xs font-semibold text-rose-500 hover:underline"
            >
              Clear All
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {files.map((file, idx) => (
              <div
                key={`${file.name}-${idx}`}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
              >
                <div className="flex items-center space-x-3 overflow-hidden">
                  <div className="h-10 w-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-brand-600 dark:text-brand-400 flex items-center justify-center flex-shrink-0">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="truncate">
                    <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {file.name}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {(file.size / (1024 * 1024)).toFixed(2)} MB • PDF Document
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => removeFile(idx)}
                  className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <button
              disabled={isProcessing}
              onClick={onStartProcessing}
              className="w-full flex items-center justify-center space-x-3 py-4 rounded-2xl bg-gradient-to-r from-brand-600 to-blue-600 hover:from-brand-700 hover:to-blue-700 text-white font-bold text-base shadow-xl shadow-brand-500/25 transition-all hover:scale-[1.01]"
            >
              <Sparkles className="h-5 w-5 animate-spin" style={{ animationDuration: '4s' }} />
              <span>Convert {files.length} Invoice{files.length > 1 ? 's' : ''} to Excel</span>
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
