import React, { useState, useEffect, useRef } from 'react';
import { ZoomIn, ZoomOut, RotateCw, FileText, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import EditableInvoiceTable from './EditableInvoiceTable';
import { renderPdfPageToCanvas } from '../../services/pdfService';

export default function SplitPreview({ 
  invoices, 
  activeInvoiceIndex, 
  setActiveInvoiceIndex, 
  onChangeInvoiceIndexData 
}) {
  const [scale, setScale] = useState(1.2);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const canvasRef = useRef(null);

  const currentInvoice = invoices[activeInvoiceIndex];

  // Render PDF page whenever active invoice, current page, or zoom scale changes
  useEffect(() => {
    let isMounted = true;
    if (currentInvoice && currentInvoice.pdfDoc) {
      setTotalPages(currentInvoice.pdfDoc.numPages || 1);
      renderPdfPageToCanvas(currentInvoice.pdfDoc, currentPage, scale)
        .then(renderedCanvas => {
          if (!isMounted || !canvasRef.current) return;
          const ctx = canvasRef.current.getContext('2d');
          canvasRef.current.width = renderedCanvas.width;
          canvasRef.current.height = renderedCanvas.height;
          ctx.drawImage(renderedCanvas, 0, 0);
        })
        .catch(err => console.warn('Canvas render error:', err));
    }
    return () => { isMounted = false; };
  }, [currentInvoice, currentPage, scale]);

  if (!invoices || invoices.length === 0) return null;

  return (
    <div className="space-y-4">
      
      {/* Invoice Multi-file Selector Tabs */}
      {invoices.length > 1 && (
        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
          {invoices.map((inv, idx) => (
            <button
              key={inv.id || idx}
              onClick={() => { setActiveInvoiceIndex(idx); setCurrentPage(1); }}
              className={`flex items-center space-x-2 px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
                activeInvoiceIndex === idx
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/20'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{inv.fileName}</span>
              <span className="ml-1 px-1.5 py-0.5 rounded-full text-[10px] bg-white/20">
                #{inv.invoiceNumber}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Side-by-Side Split Screen Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Original PDF View Canvas */}
        <div className="lg:col-span-5 bg-slate-900 rounded-3xl border border-slate-800 shadow-xl overflow-hidden flex flex-col h-[750px]">
          
          {/* Viewer Toolbar */}
          <div className="flex items-center justify-between p-3 bg-slate-950/80 border-b border-slate-800 text-slate-300">
            <div className="flex items-center space-x-2 text-xs font-semibold truncate max-w-[200px]">
              <FileText className="h-4 w-4 text-brand-400 flex-shrink-0" />
              <span className="truncate">{currentInvoice?.fileName}</span>
            </div>

            {/* Page Nav & Zoom */}
            <div className="flex items-center space-x-2">
              <button
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                className="p-1 text-slate-400 hover:text-white disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-xs font-mono">
                {currentPage} / {totalPages}
              </span>
              <button
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                className="p-1 text-slate-400 hover:text-white disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <div className="h-4 w-px bg-slate-800 mx-1"></div>

              <button
                onClick={() => setScale(s => Math.max(0.6, s - 0.2))}
                className="p-1 text-slate-400 hover:text-white"
                title="Zoom Out"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="text-xs font-mono">{Math.round(scale * 100)}%</span>
              <button
                onClick={() => setScale(s => Math.min(2.5, s + 0.2))}
                className="p-1 text-slate-400 hover:text-white"
                title="Zoom In"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Canvas Scroll Area */}
          <div className="flex-1 overflow-auto p-4 flex justify-center items-start bg-slate-950/40">
            {currentInvoice?.pdfDoc ? (
              <canvas ref={canvasRef} className="shadow-2xl rounded-lg max-w-full" />
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-2">
                <FileText className="h-12 w-12 stroke-1" />
                <p className="text-xs">PDF Preview Canvas</p>
              </div>
            )}
          </div>

        </div>

        {/* Right Side: Editable Data Table */}
        <div className="lg:col-span-7 space-y-4">
          <EditableInvoiceTable
            invoice={currentInvoice}
            onChangeInvoice={(updated) => onChangeInvoiceIndexData(activeInvoiceIndex, updated)}
          />
        </div>

      </div>

    </div>
  );
}
