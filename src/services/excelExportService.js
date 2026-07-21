import * as XLSX from 'xlsx';
import { getCurrencySymbol } from '../types/invoiceModel';

/**
 * Generate Excel (.xlsx) file from single or array of processed invoices
 */
export function exportInvoicesToExcel(invoices, options = {}) {
  const invoiceList = Array.isArray(invoices) ? invoices : [invoices];
  if (invoiceList.length === 0) return;

  const workbook = XLSX.utils.book_new();

  // 1. Line Items Detailed Sheet (Primary User Specification)
  const detailedRows = [];
  invoiceList.forEach(inv => {
    const symbol = getCurrencySymbol(inv.currency);

    if (inv.items && inv.items.length > 0) {
      inv.items.forEach(item => {
        detailedRows.push({
          'Invoice Number': inv.invoiceNumber,
          'Invoice Date': inv.invoiceDate,
          'Vendor': inv.vendorName,
          'Customer': inv.customerName,
          'GST Number': inv.gstVatNumber || 'N/A',
          'Item': item.itemCode || item.sku || 'N/A',
          'Description': item.description,
          'Quantity': item.quantity,
          'Unit Price': item.unitPrice,
          'Discount': item.discount,
          'Tax': item.tax,
          'Line Total': item.lineTotal,
          'Grand Total': inv.grandTotal,
          'Currency': inv.currency || 'USD'
        });
      });
    } else {
      // Fallback row if no line items exist
      detailedRows.push({
        'Invoice Number': inv.invoiceNumber,
        'Invoice Date': inv.invoiceDate,
        'Vendor': inv.vendorName,
        'Customer': inv.customerName,
        'GST Number': inv.gstVatNumber || 'N/A',
        'Item': 'N/A',
        'Description': 'Invoice Summary Total',
        'Quantity': 1,
        'Unit Price': inv.grandTotal,
        'Discount': inv.discountAmount || 0,
        'Tax': inv.taxAmount || 0,
        'Line Total': inv.grandTotal,
        'Grand Total': inv.grandTotal,
        'Currency': inv.currency || 'USD'
      });
    }
  });

  const detailedSheet = XLSX.utils.json_to_sheet(detailedRows);
  
  // Set explicit column widths for professional formatting
  detailedSheet['!cols'] = [
    { wch: 18 }, // Invoice Number
    { wch: 14 }, // Invoice Date
    { wch: 24 }, // Vendor
    { wch: 24 }, // Customer
    { wch: 18 }, // GST Number
    { wch: 14 }, // Item
    { wch: 36 }, // Description
    { wch: 10 }, // Quantity
    { wch: 14 }, // Unit Price
    { wch: 12 }, // Discount
    { wch: 12 }, // Tax
    { wch: 14 }, // Line Total
    { wch: 14 }, // Grand Total
    { wch: 10 }, // Currency
  ];

  XLSX.utils.book_append_sheet(workbook, detailedSheet, 'Line Items Export');

  // 2. Invoice Summary Sheet
  const summaryRows = invoiceList.map(inv => ({
    'Invoice Number': inv.invoiceNumber,
    'Invoice Date': inv.invoiceDate,
    'Due Date': inv.dueDate,
    'Vendor Name': inv.vendorName,
    'Customer Name': inv.customerName,
    'GST/VAT Number': inv.gstVatNumber || 'N/A',
    'PO Number': inv.poNumber || 'N/A',
    'Payment Terms': inv.paymentTerms || 'N/A',
    'Total Line Items': inv.items ? inv.items.length : 0,
    'Subtotal': inv.subtotal,
    'Tax Amount': inv.taxAmount,
    'Discount': inv.discountAmount,
    'Grand Total': inv.grandTotal,
    'Currency': inv.currency,
    'PDF Format': inv.pdfType === 'scanned' ? 'Scanned (OCR)' : 'Text-based',
    'Processed At': new Date(inv.processedAt).toLocaleString()
  }));

  const summarySheet = XLSX.utils.json_to_sheet(summaryRows);
  summarySheet['!cols'] = [
    { wch: 18 }, { wch: 14 }, { wch: 14 }, { wch: 24 }, { wch: 24 },
    { wch: 18 }, { wch: 14 }, { wch: 14 }, { wch: 16 }, { wch: 14 },
    { wch: 12 }, { wch: 12 }, { wch: 14 }, { wch: 10 }, { wch: 16 }, { wch: 20 }
  ];
  XLSX.utils.book_append_sheet(workbook, summarySheet, 'Invoice Summaries');

  // Generate Filename
  const timestamp = new Date().toISOString().slice(0, 10);
  const baseName = invoiceList.length === 1 
    ? `${invoiceList[0].invoiceNumber || 'Invoice'}_Extracted.xlsx`
    : `Invoices_Batch_Export_${timestamp}.xlsx`;

  // Write and trigger download
  XLSX.writeFile(workbook, options.fileName || baseName);
}

/**
 * Generate CSV file from single or array of processed invoices
 */
export function exportInvoicesToCsv(invoices, options = {}) {
  const invoiceList = Array.isArray(invoices) ? invoices : [invoices];
  if (invoiceList.length === 0) return;

  const detailedRows = [];
  invoiceList.forEach(inv => {
    if (inv.items && inv.items.length > 0) {
      inv.items.forEach(item => {
        detailedRows.push({
          'Invoice Number': inv.invoiceNumber,
          'Invoice Date': inv.invoiceDate,
          'Vendor': inv.vendorName,
          'Customer': inv.customerName,
          'GST Number': inv.gstVatNumber || '',
          'Item': item.itemCode || item.sku || '',
          'Description': item.description,
          'Quantity': item.quantity,
          'Unit Price': item.unitPrice,
          'Discount': item.discount,
          'Tax': item.tax,
          'Line Total': item.lineTotal,
          'Grand Total': inv.grandTotal,
          'Currency': inv.currency || 'USD'
        });
      });
    } else {
      detailedRows.push({
        'Invoice Number': inv.invoiceNumber,
        'Invoice Date': inv.invoiceDate,
        'Vendor': inv.vendorName,
        'Customer': inv.customerName,
        'GST Number': inv.gstVatNumber || '',
        'Item': '',
        'Description': 'Total Invoice',
        'Quantity': 1,
        'Unit Price': inv.grandTotal,
        'Discount': inv.discountAmount || 0,
        'Tax': inv.taxAmount || 0,
        'Line Total': inv.grandTotal,
        'Grand Total': inv.grandTotal,
        'Currency': inv.currency || 'USD'
      });
    }
  });

  const worksheet = XLSX.utils.json_to_sheet(detailedRows);
  const csvContent = XLSX.utils.sheet_to_csv(worksheet);

  const timestamp = new Date().toISOString().slice(0, 10);
  const fileName = options.fileName || (invoiceList.length === 1 
    ? `${invoiceList[0].invoiceNumber || 'Invoice'}_Extracted.csv`
    : `Invoices_Export_${timestamp}.csv`);

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
