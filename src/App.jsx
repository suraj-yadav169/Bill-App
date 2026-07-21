import React, { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import AuthModal from './components/auth/AuthModal';
import LoginView from './components/auth/LoginView';
import Dropzone from './components/converter/Dropzone';
import ProcessingProgress from './components/converter/ProcessingProgress';
import SplitPreview from './components/converter/SplitPreview';
import ExportBar from './components/converter/ExportBar';
import DashboardView from './components/dashboard/DashboardView';
import HistoryView from './components/history/HistoryView';
import SettingsView from './components/settings/SettingsView';
import AdminPanelView from './components/admin/AdminPanelView';

import { 
  getStoredUserSession, 
  saveUserSession, 
  getStoredConversions, 
  saveConversion, 
  deleteConversion,
  getStoredSettings,
  saveStoredSettings
} from './services/storageService';
import { extractPdfRawText } from './services/pdfService';
import { performOcrOnPdf } from './services/ocrService';
import { extractInvoiceData } from './services/aiExtractorService';

export default function App() {
  const [activeTab, setActiveTab] = useState('converter'); // 'converter' | 'dashboard' | 'history' | 'settings' | 'admin'
  const [darkMode, setDarkMode] = useState(true);
  const [userSession, setUserSession] = useState(getStoredUserSession());
  const [settings, setSettings] = useState(getStoredSettings());
  const [conversions, setConversions] = useState(getStoredConversions());
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Converter Pipeline States
  const [files, setFiles] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentFileIndex, setCurrentFileIndex] = useState(0);
  const [progressState, setProgressState] = useState({ percent: 0, message: '', step: 'loading' });
  const [processedInvoices, setProcessedInvoices] = useState([]);
  const [activeInvoiceIndex, setActiveInvoiceIndex] = useState(0);

  // Theme Sync
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Auth Callbacks
  const handleLoginSuccess = (user) => {
    const updated = { isLoggedIn: true, user };
    setUserSession(updated);
    saveUserSession(updated);
  };

  const handleLogout = () => {
    const updated = { isLoggedIn: false, user: null };
    setUserSession(updated);
    saveUserSession(updated);
    setActiveTab('login');
  };

  // Process PDF Files Pipeline
  const startProcessingFiles = async () => {
    if (files.length === 0) return;

    setIsProcessing(true);
    const results = [];

    for (let i = 0; i < files.length; i++) {
      setCurrentFileIndex(i);
      const file = files[i];

      try {
        // Step 1: Raw Text Extraction & Scanned Check
        setProgressState({ percent: 10, message: `Reading PDF text content for "${file.name}"...`, step: 'loading' });
        const { numPages, fullText, isScanned, pdfDoc } = await extractPdfRawText(file, (p) => setProgressState(p));

        let textForAi = fullText;
        let pdfType = 'text';

        // Step 2: Scanned Detection & OCR Engine
        if (isScanned) {
          pdfType = 'scanned';
          setProgressState({ percent: 45, message: `Scanned PDF detected! Initializing Tesseract AI OCR Engine...`, step: 'ocr' });
          textForAi = await performOcrOnPdf(pdfDoc, numPages, (p) => setProgressState(p));
        }

        // Step 3: AI Invoice Extraction Engine
        setProgressState({ percent: 85, message: `AI Extracting header fields, line items & totals...`, step: 'ai' });
        const invoiceData = await extractInvoiceData(
          textForAi, 
          { fileName: file.name, fileSize: file.size, pageCount: numPages, pdfType }, 
          settings.geminiApiKey
        );

        invoiceData.id = `conv-${Date.now()}-${i}`;
        invoiceData.pdfDoc = pdfDoc; // attach doc for canvas rendering in split preview

        results.push(invoiceData);

        // Save to persistent storage history
        const updatedHistory = saveConversion(invoiceData);
        setConversions(updatedHistory);

      } catch (err) {
        console.error('Error processing PDF file:', err);
        alert(`Failed to process ${file.name}: ${err.message || 'Unknown error'}`);
      }
    }

    setProgressState({ percent: 100, message: 'Extraction complete!', step: 'complete' });
    setProcessedInvoices(results);
    setActiveInvoiceIndex(0);
    setIsProcessing(false);
  };

  const handleUpdateInvoiceIndexData = (index, updatedInvoice) => {
    const updatedList = [...processedInvoices];
    updatedList[index] = updatedInvoice;
    setProcessedInvoices(updatedList);

    // Sync persistent storage
    const updatedHistory = saveConversion(updatedInvoice);
    setConversions(updatedHistory);
  };

  const handleResetConverter = () => {
    setFiles([]);
    setProcessedInvoices([]);
    setProgressState({ percent: 0, message: '', step: 'loading' });
    setIsProcessing(false);
  };

  const handleDeleteConversion = (id) => {
    const updated = deleteConversion(id);
    setConversions(updated);
  };

  const handleSaveSettings = (newSettings) => {
    setSettings(newSettings);
    saveStoredSettings(newSettings);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        userSession={userSession}
        openAuthModal={() => setIsAuthModalOpen(true)}
        handleLogout={handleLogout}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* TAB 1: CONVERTER WORKFLOW */}
        {activeTab === 'converter' && (
          <div className="space-y-8">
            
            {/* Step 1: Upload Dropzone (when no active processing or preview) */}
            {!isProcessing && processedInvoices.length === 0 && (
              <Dropzone
                files={files}
                setFiles={setFiles}
                onStartProcessing={startProcessingFiles}
                isProcessing={isProcessing}
              />
            )}

            {/* Step 2: Live Processing Progress Indicator */}
            {isProcessing && (
              <ProcessingProgress
                currentFileIndex={currentFileIndex}
                totalFiles={files.length}
                progressState={progressState}
              />
            )}

            {/* Step 3: Split Preview & Interactive Editable Table */}
            {!isProcessing && processedInvoices.length > 0 && (
              <div className="space-y-6">
                <SplitPreview
                  invoices={processedInvoices}
                  activeInvoiceIndex={activeInvoiceIndex}
                  setActiveInvoiceIndex={setActiveInvoiceIndex}
                  onChangeInvoiceIndexData={handleUpdateInvoiceIndexData}
                />

                <ExportBar
                  invoices={processedInvoices}
                  onReset={handleResetConverter}
                />
              </div>
            )}

          </div>
        )}

        {/* TAB 2: DASHBOARD */}
        {activeTab === 'dashboard' && (
          <DashboardView
            conversions={conversions}
            onNavigateConverter={() => setActiveTab('converter')}
          />
        )}

        {/* TAB 3: CONVERSION HISTORY */}
        {activeTab === 'history' && (
          <HistoryView
            conversions={conversions}
            onDeleteConversion={handleDeleteConversion}
          />
        )}

        {/* TAB 4: SETTINGS */}
        {activeTab === 'settings' && (
          <SettingsView
            settings={settings}
            onSaveSettings={handleSaveSettings}
          />
        )}

        {/* TAB 5: ADMIN PANEL */}
        {activeTab === 'admin' && (
          <AdminPanelView
            conversions={conversions}
          />
        )}

        {/* TAB 6: STANDALONE LOGIN PAGE */}
        {activeTab === 'login' && (
          <LoginView
            onLoginSuccess={handleLoginSuccess}
            onNavigateConverter={() => setActiveTab('converter')}
          />
        )}

      </main>

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            Invoice PDF to Excel Converter • Production AI SaaS Application
          </div>
          <div className="flex items-center space-x-4">
            <span>Text & Scanned OCR Engine</span>
            <span>•</span>
            <span>Multi-sheet Excel Export</span>
            <span>•</span>
            <span>Google Gemini AI Ready</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
