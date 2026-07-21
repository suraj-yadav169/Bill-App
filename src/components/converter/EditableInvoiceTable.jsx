import React from 'react';
import { Plus, Trash2, Hash, Calendar, Building, User, FileCode, DollarSign, Tag, Calculator } from 'lucide-react';
import { getCurrencySymbol, recalculateInvoiceTotals } from '../../types/invoiceModel';

export default function EditableInvoiceTable({ invoice, onChangeInvoice }) {
  if (!invoice) return null;

  const symbol = getCurrencySymbol(invoice.currency);

  const handleHeaderChange = (field, value) => {
    const updated = { ...invoice, [field]: value };
    onChangeInvoice(recalculateInvoiceTotals(updated));
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...invoice.items];
    updatedItems[index] = {
      ...updatedItems[index],
      [field]: value
    };
    const updated = { ...invoice, items: updatedItems };
    onChangeInvoice(recalculateInvoiceTotals(updated));
  };

  const handleAddItem = () => {
    const newItem = {
      id: `item-${Date.now()}`,
      itemCode: `SKU-${101 + invoice.items.length}`,
      description: 'New Line Item',
      sku: `SKU-${101 + invoice.items.length}`,
      quantity: 1,
      unitPrice: 100,
      discount: 0,
      tax: 10,
      lineTotal: 110
    };
    const updated = { ...invoice, items: [...invoice.items, newItem] };
    onChangeInvoice(recalculateInvoiceTotals(updated));
  };

  const handleRemoveItem = (index) => {
    const updatedItems = invoice.items.filter((_, i) => i !== index);
    const updated = { ...invoice, items: updatedItems };
    onChangeInvoice(recalculateInvoiceTotals(updated));
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden space-y-6 p-6">
      
      {/* Table Header Badges */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-1 text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded-full border border-emerald-200 dark:border-emerald-800">
              AI Extracted • {invoice.confidenceScore}% Confidence
            </span>
            <span className={`px-2.5 py-1 text-xs font-bold rounded-full border ${
              invoice.pdfType === 'scanned' 
                ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border-amber-200' 
                : 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border-blue-200'
            }`}>
              {invoice.pdfType === 'scanned' ? 'Scanned (OCR)' : 'Text-based PDF'}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Review and edit any extracted invoice field below. All math recalculates automatically.
          </p>
        </div>
      </div>

      {/* Grid of Invoice Header Metadata */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-850/60 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800/60">
        
        {/* Invoice Number */}
        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
            Invoice Number
          </label>
          <div className="relative">
            <Hash className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={invoice.invoiceNumber}
              onChange={(e) => handleHeaderChange('invoiceNumber', e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none text-slate-900 dark:text-white"
            />
          </div>
        </div>

        {/* Invoice Date */}
        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
            Invoice Date
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="date"
              value={invoice.invoiceDate}
              onChange={(e) => handleHeaderChange('invoiceDate', e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none text-slate-900 dark:text-white"
            />
          </div>
        </div>

        {/* Due Date */}
        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
            Due Date
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="date"
              value={invoice.dueDate}
              onChange={(e) => handleHeaderChange('dueDate', e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none text-slate-900 dark:text-white"
            />
          </div>
        </div>

        {/* Vendor Name */}
        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
            Vendor Name
          </label>
          <div className="relative">
            <Building className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={invoice.vendorName}
              onChange={(e) => handleHeaderChange('vendorName', e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none text-slate-900 dark:text-white"
            />
          </div>
        </div>

        {/* Customer Name */}
        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
            Customer Name
          </label>
          <div className="relative">
            <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={invoice.customerName}
              onChange={(e) => handleHeaderChange('customerName', e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none text-slate-900 dark:text-white"
            />
          </div>
        </div>

        {/* GST / VAT Number */}
        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
            GST / VAT Number
          </label>
          <div className="relative">
            <Tag className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={invoice.gstVatNumber}
              onChange={(e) => handleHeaderChange('gstVatNumber', e.target.value)}
              placeholder="e.g. 27AAACB1234C1Z1"
              className="w-full pl-9 pr-3 py-2 text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none text-slate-900 dark:text-white"
            />
          </div>
        </div>

        {/* Currency */}
        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
            Currency
          </label>
          <select
            value={invoice.currency}
            onChange={(e) => handleHeaderChange('currency', e.target.value)}
            className="w-full px-3 py-2 text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none text-slate-900 dark:text-white"
          >
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
            <option value="INR">INR (₹)</option>
            <option value="CAD">CAD (CA$)</option>
            <option value="AUD">AUD (A$)</option>
            <option value="AED">AED</option>
          </select>
        </div>

        {/* PO Number */}
        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
            PO Number
          </label>
          <input
            type="text"
            value={invoice.poNumber}
            onChange={(e) => handleHeaderChange('poNumber', e.target.value)}
            placeholder="e.g. PO-8819"
            className="w-full px-3 py-2 text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none text-slate-900 dark:text-white"
          />
        </div>

        {/* Payment Terms */}
        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
            Payment Terms
          </label>
          <input
            type="text"
            value={invoice.paymentTerms}
            onChange={(e) => handleHeaderChange('paymentTerms', e.target.value)}
            placeholder="Net 30, Due on Receipt"
            className="w-full px-3 py-2 text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none text-slate-900 dark:text-white"
          />
        </div>

      </div>

      {/* Editable Line Items Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Line Items ({invoice.items?.length || 0})
          </h4>
          <button
            onClick={handleAddItem}
            className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-bold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950/60 hover:bg-brand-100 rounded-xl border border-brand-200 dark:border-brand-800 transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Item Row</span>
          </button>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3 w-10">#</th>
                <th className="p-3">SKU / Code</th>
                <th className="p-3 min-w-[200px]">Description</th>
                <th className="p-3 w-20 text-right">Qty</th>
                <th className="p-3 w-28 text-right">Unit Price ({symbol})</th>
                <th className="p-3 w-24 text-right">Disc ({symbol})</th>
                <th className="p-3 w-24 text-right">Tax ({symbol})</th>
                <th className="p-3 w-28 text-right">Line Total ({symbol})</th>
                <th className="p-3 w-10 text-center"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-800 dark:text-slate-200 font-medium">
              {invoice.items && invoice.items.length > 0 ? (
                invoice.items.map((item, idx) => (
                  <tr key={item.id || idx} className="hover:bg-slate-50 dark:hover:bg-slate-850/50 transition-colors">
                    <td className="p-3 text-slate-400 text-[11px] font-mono">{idx + 1}</td>
                    
                    <td className="p-2">
                      <input
                        type="text"
                        value={item.sku || item.itemCode || ''}
                        onChange={(e) => handleItemChange(idx, 'sku', e.target.value)}
                        className="w-full px-2 py-1 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-1 focus:ring-brand-500 focus:outline-none"
                      />
                    </td>

                    <td className="p-2">
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => handleItemChange(idx, 'description', e.target.value)}
                        className="w-full px-2 py-1 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-1 focus:ring-brand-500 focus:outline-none font-semibold"
                      />
                    </td>

                    <td className="p-2">
                      <input
                        type="number"
                        step="any"
                        value={item.quantity}
                        onChange={(e) => handleItemChange(idx, 'quantity', e.target.value)}
                        className="w-full px-2 py-1 text-xs text-right bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-1 focus:ring-brand-500 focus:outline-none font-mono"
                      />
                    </td>

                    <td className="p-2">
                      <input
                        type="number"
                        step="any"
                        value={item.unitPrice}
                        onChange={(e) => handleItemChange(idx, 'unitPrice', e.target.value)}
                        className="w-full px-2 py-1 text-xs text-right bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-1 focus:ring-brand-500 focus:outline-none font-mono"
                      />
                    </td>

                    <td className="p-2">
                      <input
                        type="number"
                        step="any"
                        value={item.discount}
                        onChange={(e) => handleItemChange(idx, 'discount', e.target.value)}
                        className="w-full px-2 py-1 text-xs text-right bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-1 focus:ring-brand-500 focus:outline-none font-mono"
                      />
                    </td>

                    <td className="p-2">
                      <input
                        type="number"
                        step="any"
                        value={item.tax}
                        onChange={(e) => handleItemChange(idx, 'tax', e.target.value)}
                        className="w-full px-2 py-1 text-xs text-right bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-1 focus:ring-brand-500 focus:outline-none font-mono"
                      />
                    </td>

                    <td className="p-3 text-right font-mono font-bold text-brand-600 dark:text-brand-400">
                      {symbol}{(item.lineTotal || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>

                    <td className="p-2 text-center">
                      <button
                        onClick={() => handleRemoveItem(idx)}
                        className="p-1 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="p-8 text-center text-slate-400 italic">
                    No line items found. Click "Add Item Row" to add custom line items.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Footer Calculations */}
      <div className="flex flex-col sm:flex-row justify-end items-end pt-4 border-t border-slate-200 dark:border-slate-800">
        <div className="w-full sm:w-80 bg-slate-50 dark:bg-slate-850 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 space-y-2 text-xs">
          <div className="flex justify-between text-slate-600 dark:text-slate-400">
            <span>Subtotal:</span>
            <span className="font-mono font-semibold">{symbol}{(invoice.subtotal || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="flex justify-between text-slate-600 dark:text-slate-400">
            <span>Total Discount:</span>
            <span className="font-mono font-semibold text-amber-600">-{symbol}{(invoice.discountAmount || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="flex justify-between text-slate-600 dark:text-slate-400">
            <span>Total Tax:</span>
            <span className="font-mono font-semibold">{symbol}{(invoice.taxAmount || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center text-sm font-extrabold text-slate-900 dark:text-white">
            <span>Grand Total:</span>
            <span className="font-mono text-base text-brand-600 dark:text-brand-400">
              {symbol}{(invoice.grandTotal || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}
