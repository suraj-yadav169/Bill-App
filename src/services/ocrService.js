import { createWorker } from 'tesseract.js';
import { renderPdfPageToCanvas } from './pdfService';

/**
 * Perform Optical Character Recognition (OCR) on scanned PDF pages
 */
export async function performOcrOnPdf(pdfDoc, numPages, onProgress) {
  let worker = null;
  let ocrFullText = '';

  try {
    if (onProgress) onProgress({ step: 'ocr', percent: 50, message: 'Initializing Tesseract OCR Engine...' });
    
    worker = await createWorker('eng', 1, {
      logger: m => {
        if (m.status === 'recognizing text' && onProgress) {
          const progressPercent = 50 + Math.round(m.progress * 40);
          onProgress({ 
            step: 'ocr', 
            percent: Math.min(92, progressPercent), 
            message: `OCR Processing scanned pages: ${Math.round(m.progress * 100)}%` 
          });
        }
      }
    });

    for (let pageNum = 1; pageNum <= numPages; pageNum++) {
      if (onProgress) {
        onProgress({ 
          step: 'ocr', 
          percent: 50 + Math.round(((pageNum - 1) / numPages) * 40), 
          message: `Scanning Page ${pageNum} of ${numPages} with AI OCR...` 
        });
      }

      const canvas = await renderPdfPageToCanvas(pdfDoc, pageNum, 2.0); // High DPI scale for OCR accuracy
      const imageDataUrl = canvas.toDataURL('image/png');

      const { data } = await worker.recognize(imageDataUrl);
      ocrFullText += `--- Page ${pageNum} (OCR Scanned) ---\n` + data.text + '\n';
    }

    await worker.terminate();
    return ocrFullText;

  } catch (error) {
    console.error('OCR Extraction error:', error);
    if (worker) {
      try { await worker.terminate(); } catch (e) { /* ignore */ }
    }
    throw new Error(`OCR Processing Failed: ${error.message || 'Could not perform text recognition on scanned document.'}`);
  }
}
