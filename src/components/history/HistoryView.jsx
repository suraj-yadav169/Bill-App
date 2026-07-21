import React, { useState } from 'react';
import { Search, Filter, Download, Trash2, FileSpreadsheet, FileText, Calendar, Building } from 'lucide-react';
import { exportInvoicesToExcel, exportInvoicesToCsv } from '../../services/excelExportService';

export default function HistoryView({ conversions, onDeleteConversion, onClearAll }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all'); // 'all' | 'text' | 'scanned'
  const [selectedIds, setSelectedIds] = useState([]);

  const filtered = conversions.filter(c => {
    const matchesSearch = 
      c.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.fileName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = typeFilter === 'all' || c.pdfType === typeFilter;

    return matchesSearch && matchesType;
  });

  const toggleSelectAll = () => {
    if (selectedIds.length === filtered.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map(f => f.id));
    }
  };

  const toggleSelectOne = (id) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleExportSelected = () => {
    const itemsToExport = conversions.filter(c => selectedIds.includes(c.id));
    if (itemsToExport.length > 0) {
      exportInvoicesToExcel(itemsToExport, { fileName: `Batch_Invoices_${selectedIds.length}_Export.xlsx` });
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Search & Action Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by Invoice #, Vendor, Customer, or File name..."
            className="w-full pl-10 pr-4 py-2.5 text-xs font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-brand-500 focus:outline-none dark:text-white"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setTypeFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                typeFilter === 'all' ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm' : 'text-slate-500'
              }`}
            >
              All Types
            </button>
            <button
              onClick={() => setTypeFilter('text')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                typeFilter === 'text' ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm' : 'text-slate-500'
              }`}
            >
              Text PDF
            </button>
            <button
              onClick={() => setTypeFilter('scanned')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                typeFilter === 'scanned' ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm' : 'text-slate-500'
              }`}
            >
              Scanned (OCR)
            </button>
          </div>

          {selectedIds.length > 0 && (
            <button
              onClick={handleExportSelected}
              className="flex items-center space-x-1.5 px-4 py-2.5 rounded-2xl text-xs font-bold bg-brand-600 hover:bg-brand-700 text-white shadow-lg shadow-brand-500/20 transition-all"
            >
              <FileSpreadsheet className="h-4 w-4" />
              <span>Export {selectedIds.length} to Excel</span>
            </button>
          )}
        </div>

      </div>

      {/* Conversion Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-4 w-10">
                  <input
                    type="checkbox"
                    checked={selectedIds.length === filtered.length && filtered.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                  />
                </th>
                <th className="p-4">Invoice #</th>
                <th className="p-4">Date</th>
                <th className="p-4">Vendor</th>
                <th className="p-4">Customer</th>
                <th className="p-4">PDF Format</th>
                <th className="p-4 text-right">Grand Total</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-medium text-slate-800 dark:text-slate-200">
              {filtered.length > 0 ? (
                filtered.map(c => (
                  <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-slate-850/50 transition-colors">
                    <td className="p-4">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(c.id)}
                        onChange={() => toggleSelectOne(c.id)}
                        className="rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                      />
                    </td>
                    <td className="p-4 font-mono font-bold text-brand-600 dark:text-brand-400">
                      {c.invoiceNumber}
                    </td>
                    <td className="p-4 text-slate-500">
                      {c.invoiceDate}
                    </td>
                    <td className="p-4 font-semibold">
                      {c.vendorName}
                    </td>
                    <td className="p-4 text-slate-600 dark:text-slate-300">
                      {c.customerName}
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 text-[10px] uppercase font-bold rounded-full ${
                        c.pdfType === 'scanned' 
                          ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300' 
                          : 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300'
                      }`}>
                        {c.pdfType === 'scanned' ? 'Scanned OCR' : 'Text PDF'}
                      </span>
                    </td>
                    <td className="p-4 text-right font-mono font-bold text-slate-900 dark:text-white">
                      {c.currency} {c.grandTotal?.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <button
                          onClick={() => exportInvoicesToExcel(c)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-brand-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          title="Download Excel"
                        >
                          <FileSpreadsheet className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => exportInvoicesToCsv(c)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-emerald-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          title="Download CSV"
                        >
                          <FileText className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => onDeleteConversion(c.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          title="Delete Record"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="p-12 text-center text-slate-400">
                    No conversion history matches your search filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
