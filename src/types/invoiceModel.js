/**
 * Invoice Data Model Schema
 */

export const DEFAULT_INVOICE_FIELDS = {
  // Header Metadata
  invoiceNumber: '',
  invoiceDate: '',
  dueDate: '',
  vendorName: '',
  customerName: '',
  gstVatNumber: '',
  currency: 'USD',
  poNumber: '',
  paymentTerms: '',
  
  // Amounts
  subtotal: 0,
  taxRate: 0,
  taxAmount: 0,
  discountAmount: 0,
  grandTotal: 0,
  
  // System Metadata
  fileName: '',
  fileSize: 0,
  pageCount: 1,
  pdfType: 'text', // 'text' | 'scanned'
  confidenceScore: 98,
  processedAt: null,
  
  // Line Items
  items: []
};

export const DEFAULT_LINE_ITEM = {
  id: '',
  itemCode: '',
  description: '',
  sku: '',
  quantity: 1,
  unitPrice: 0,
  discount: 0,
  tax: 0,
  lineTotal: 0
};

/**
 * Recalculate line totals and invoice total based on items array
 */
export function recalculateInvoiceTotals(invoice) {
  const updatedItems = (invoice.items || []).map(item => {
    const qty = parseFloat(item.quantity) || 0;
    const price = parseFloat(item.unitPrice) || 0;
    const disc = parseFloat(item.discount) || 0;
    const tax = parseFloat(item.tax) || 0;
    
    // Line total = (qty * price) - disc + tax
    const lineTotal = Math.max(0, (qty * price) - disc + tax);
    return {
      ...item,
      quantity: qty,
      unitPrice: price,
      discount: disc,
      tax: tax,
      lineTotal: Math.round(lineTotal * 100) / 100
    };
  });

  const subtotal = updatedItems.reduce((acc, item) => acc + (item.quantity * item.unitPrice), 0);
  const totalDiscount = updatedItems.reduce((acc, item) => acc + (parseFloat(item.discount) || 0), 0);
  const totalTax = updatedItems.reduce((acc, item) => acc + (parseFloat(item.tax) || 0), 0);
  const calculatedGrandTotal = Math.max(0, subtotal - totalDiscount + totalTax);

  return {
    ...invoice,
    items: updatedItems,
    subtotal: Math.round(subtotal * 100) / 100,
    discountAmount: Math.round(totalDiscount * 100) / 100,
    taxAmount: Math.round(totalTax * 100) / 100,
    grandTotal: invoice.grandTotal && Math.abs(invoice.grandTotal - calculatedGrandTotal) < 1 
      ? invoice.grandTotal 
      : Math.round(calculatedGrandTotal * 100) / 100
  };
}

/**
 * Currency Symbol Helper
 */
export function getCurrencySymbol(currencyCode = 'USD') {
  const symbols = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    INR: '₹',
    CAD: 'CA$',
    AUD: 'A$',
    JPY: '¥',
    CNY: '¥',
    AED: 'AED '
  };
  return symbols[currencyCode?.toUpperCase()] || `${currencyCode} `;
}
