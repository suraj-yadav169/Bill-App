/**
 * LocalStorage & Data Persistence Service
 */

const KEYS = {
  USER_SESSION: 'invoice_pdf_user_session',
  CONVERSIONS_HISTORY: 'invoice_pdf_conversions_history',
  APP_SETTINGS: 'invoice_pdf_app_settings',
  SYSTEM_LOGS: 'invoice_pdf_system_logs'
};

// Initial Demo/Seed Data
const SEED_CONVERSIONS = [
  {
    id: 'conv-001',
    fileName: 'Amazon_Cloud_Services_INV8921.pdf',
    fileSize: 1024 * 450,
    invoiceNumber: 'AMZ-2024-8921',
    invoiceDate: '2026-07-15',
    dueDate: '2026-08-15',
    vendorName: 'Amazon Web Services, Inc.',
    customerName: 'TechCorp Solutions LLC',
    gstVatNumber: '27AAACA1234A1Z5',
    currency: 'USD',
    poNumber: 'PO-9921',
    paymentTerms: 'Net 30',
    subtotal: 1850.00,
    taxAmount: 185.00,
    discountAmount: 0,
    grandTotal: 2035.00,
    pdfType: 'text',
    confidenceScore: 99,
    processedAt: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
    items: [
      { id: 'i1', itemCode: 'AWS-EC2', description: 'EC2 Compute Instances (c5.2xlarge)', sku: 'AWS-EC2-C5', quantity: 2, unitPrice: 450.00, discount: 0, tax: 90.00, lineTotal: 990.00 },
      { id: 'i2', itemCode: 'AWS-S3', description: 'S3 Cloud Storage Standard 5TB', sku: 'AWS-S3-STD', quantity: 1, unitPrice: 950.00, discount: 0, tax: 95.00, lineTotal: 1045.00 }
    ]
  },
  {
    id: 'conv-002',
    fileName: 'Scanned_Restaurant_Bill_1042.pdf',
    fileSize: 1024 * 1250,
    invoiceNumber: 'REST-1042',
    invoiceDate: '2026-07-18',
    dueDate: '2026-07-18',
    vendorName: 'The Grand Bistro & Grill',
    customerName: 'Walk-in Guest',
    gstVatNumber: '07AAAAA0000A1Z5',
    currency: 'USD',
    poNumber: 'N/A',
    paymentTerms: 'Due on Receipt',
    subtotal: 340.00,
    taxAmount: 34.00,
    discountAmount: 15.00,
    grandTotal: 359.00,
    pdfType: 'scanned',
    confidenceScore: 94,
    processedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    items: [
      { id: 'i1', itemCode: 'FOOD-01', description: 'Executive Business Buffet x4', sku: 'MENU-BUFF', quantity: 4, unitPrice: 60.00, discount: 15.00, tax: 22.50, lineTotal: 247.50 },
      { id: 'i2', itemCode: 'BEV-04', description: 'Sparkling Mineral Water & Beverages', sku: 'MENU-BEV', quantity: 5, unitPrice: 20.00, discount: 0, tax: 11.50, lineTotal: 111.50 }
    ]
  },
  {
    id: 'conv-003',
    fileName: 'GST_Invoice_Medical_Supplies.pdf',
    fileSize: 1024 * 820,
    invoiceNumber: 'MED-IN-5501',
    invoiceDate: '2026-07-20',
    dueDate: '2026-08-04',
    vendorName: 'Apex Healthcare Equipment Pvt Ltd',
    customerName: 'City General Hospital',
    gstVatNumber: '29AAACX9988X1Z2',
    currency: 'INR',
    poNumber: 'PO-MED-441',
    paymentTerms: 'Net 15',
    subtotal: 125000.00,
    taxAmount: 22500.00,
    discountAmount: 5000.00,
    grandTotal: 142500.00,
    pdfType: 'text',
    confidenceScore: 98,
    processedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    items: [
      { id: 'i1', itemCode: 'HSN-9018', description: 'Digital Patient Monitors Pro', sku: 'MED-MON-01', quantity: 5, unitPrice: 20000.00, discount: 5000.00, tax: 18000.00, lineTotal: 113000.00 },
      { id: 'i2', itemCode: 'HSN-9019', description: 'Surgical Stainless Steel Tool Sets', sku: 'MED-SURG-05', quantity: 5, unitPrice: 5000.00, discount: 0, tax: 4500.00, lineTotal: 29500.00 }
    ]
  }
];

export const DEFAULT_USER_SESSION = {
  isLoggedIn: true,
  user: {
    id: 'user-001',
    name: 'Alex Morgan',
    email: 'alex.morgan@enterprise.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    role: 'Admin', // 'Admin' | 'User'
    company: 'Nexus Innovations Ltd'
  }
};

export const DEFAULT_APP_SETTINGS = {
  companyName: 'Nexus Innovations Ltd',
  defaultCurrency: 'USD',
  defaultTaxRate: 10,
  geminiApiKey: '',
  exportFormat: 'xlsx', // 'xlsx' | 'csv'
  autoDownload: false,
  includeSummarySheet: true,
  themeMode: 'dark' // 'dark' | 'light'
};

export function getStoredUserSession() {
  try {
    const data = localStorage.getItem(KEYS.USER_SESSION);
    return data ? JSON.parse(data) : DEFAULT_USER_SESSION;
  } catch (e) {
    return DEFAULT_USER_SESSION;
  }
}

export function saveUserSession(session) {
  try {
    localStorage.setItem(KEYS.USER_SESSION, JSON.stringify(session));
  } catch (e) { console.error('Save session failed:', e); }
}

export function getStoredConversions() {
  try {
    const data = localStorage.getItem(KEYS.CONVERSIONS_HISTORY);
    if (data) return JSON.parse(data);
    
    // Seed initial data if first time
    localStorage.setItem(KEYS.CONVERSIONS_HISTORY, JSON.stringify(SEED_CONVERSIONS));
    return SEED_CONVERSIONS;
  } catch (e) {
    return SEED_CONVERSIONS;
  }
}

export function saveConversion(conversion) {
  try {
    const history = getStoredConversions();
    const updated = [conversion, ...history.filter(c => c.id !== conversion.id)];
    localStorage.setItem(KEYS.CONVERSIONS_HISTORY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Save conversion failed:', e);
    return [];
  }
}

export function deleteConversion(id) {
  try {
    const history = getStoredConversions();
    const filtered = history.filter(c => c.id !== id);
    localStorage.setItem(KEYS.CONVERSIONS_HISTORY, JSON.stringify(filtered));
    return filtered;
  } catch (e) {
    return [];
  }
}

export function clearAllConversions() {
  try {
    localStorage.setItem(KEYS.CONVERSIONS_HISTORY, JSON.stringify([]));
  } catch (e) { /* ignore */ }
}

export function getStoredSettings() {
  try {
    const data = localStorage.getItem(KEYS.APP_SETTINGS);
    return data ? JSON.parse(data) : DEFAULT_APP_SETTINGS;
  } catch (e) {
    return DEFAULT_APP_SETTINGS;
  }
}

export function saveStoredSettings(settings) {
  try {
    localStorage.setItem(KEYS.APP_SETTINGS, JSON.stringify(settings));
  } catch (e) { console.error('Save settings failed:', e); }
}

export function getSystemLogs() {
  return [
    { id: 'log-1', level: 'INFO', message: 'PDF Parser worker initialized successfully.', timestamp: new Date(Date.now() - 120000).toISOString() },
    { id: 'log-2', level: 'INFO', message: 'OCR Tesseract worker language set to eng.', timestamp: new Date(Date.now() - 360000).toISOString() },
    { id: 'log-3', level: 'SUCCESS', message: 'Batch export generated 3 invoices into .xlsx worksheet.', timestamp: new Date(Date.now() - 720000).toISOString() }
  ];
}
