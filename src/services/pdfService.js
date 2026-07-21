import * as pdfjsLib from 'pdfjs-dist';

// Configure PDF.js Worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export const MAX_FILE_SIZE_BYTES = 20 * 1024 * 1024; // 20 MB

/**
 * Validate file format and size
 */
export function validatePdfFile(file) {
  if (!file) {
    return { valid: false, error: 'No file selected.' };
  }

  const isPdfType = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  if (!isPdfType) {
    return { valid: false, error: `"${file.name}" is not a valid PDF file. Please upload .pdf documents only.` };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
    return { valid: false, error: `"${file.name}" exceeds maximum allowed file size of 20MB (File size: ${sizeMb}MB).` };
  }

  return { valid: true };
}

/**
 * Extract raw text content and determine if scanned or text-based
 */
export async function extractPdfRawText(file, onProgress) {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  
  if (onProgress) onProgress({ step: 'loading', percent: 15, message: 'Loading PDF document...' });
  const pdfDoc = await loadingTask.promise;
  const numPages = pdfDoc.numPages;

  let fullText = '';
  let pageTexts = [];
  let totalChars = 0;

  for (let i = 1; i <= numPages; i++) {
    const page = await pdfDoc.getPage(i);
    const textContent = await page.getTextContent();
    
    // Sort items visually by Y then X
    const pageItems = textContent.items.map(item => ({
      str: item.str,
      x: item.transform[4],
      y: item.transform[5],
      hasEOL: item.hasEOL
    }));

    // Reconstruct lines based on vertical Y position
    const lines = [];
    let currentY = null;
    let currentLine = [];

    pageItems.forEach(item => {
      if (!item.str.trim() && !item.hasEOL) return;
      if (currentY === null || Math.abs(item.y - currentY) > 4) {
        if (currentLine.length > 0) {
          lines.push(currentLine.join(' '));
        }
        currentLine = [item.str];
        currentY = item.y;
      } else {
        currentLine.push(item.str);
      }
    });
    if (currentLine.length > 0) {
      lines.push(currentLine.join(' '));
    }

    const pageString = lines.join('\n');
    pageTexts.push(pageString);
    fullText += `--- Page ${i} ---\n` + pageString + '\n';
    totalChars += pageString.trim().length;

    if (onProgress) {
      const percent = 15 + Math.round((i / numPages) * 35);
      onProgress({ step: 'reading', percent, message: `Reading page ${i} of ${numPages}...` });
    }
  }

  // Scanned Detection Logic: Average < 60 characters per page indicates an image/scanned PDF
  const avgCharsPerPage = totalChars / numPages;
  const isScanned = avgCharsPerPage < 60;

  return {
    numPages,
    fullText,
    pageTexts,
    isScanned,
    pdfDoc
  };
}

/**
 * Render a page of the PDF to a HTML Canvas element
 */
export async function renderPdfPageToCanvas(pdfDoc, pageNumber = 1, scale = 1.8) {
  const page = await pdfDoc.getPage(pageNumber);
  const viewport = page.getViewport({ scale });
  
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  canvas.height = viewport.height;
  canvas.width = viewport.width;

  await page.render({
    canvasContext: context,
    viewport: viewport
  }).promise;

  return canvas;
}

/**
 * Render first page to DataURL image string for thumbnail preview
 */
export async function generatePdfThumbnail(file) {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const canvas = await renderPdfPageToCanvas(pdfDoc, 1, 0.8);
    return canvas.toDataURL('image/png');
  } catch (err) {
    console.warn('Could not generate PDF thumbnail:', err);
    return null;
  }
}
