import { PDFDocument } from 'pdf-lib';
import { saveAs } from 'file-saver';

export class PDFMerger {
  static async processFiles(files) {
    const validFiles = [];
    
    for (const file of files) {
      if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
        console.warn('Skipping non-PDF file:', file.name);
        continue;
      }
      
      // Check for duplicate files
      const isDuplicate = validFiles.some(f => 
        f.name === file.name && 
        f.size === file.size && 
        f.lastModified === file.lastModified
      );
      
      if (!isDuplicate) {
        validFiles.push(file);
      }
    }
    
    return validFiles;
  }

  static parsePageRange(rangeInput, totalPages) {
    if (!rangeInput || rangeInput.trim() === '') {
      // Return all pages (0-based indices)
      return Array.from({ length: totalPages }, (_, i) => i);
    }
    
    const pages = new Set();
    const ranges = rangeInput.split(',');
    
    for (const range of ranges) {
      const bounds = range.split('-').map(num => {
        const parsed = parseInt(num.trim());
        return isNaN(parsed) ? 0 : Math.max(1, Math.min(parsed, totalPages));
      });
      
      if (bounds.length === 1) {
        // Single page
        const page = bounds[0] - 1; // Convert to 0-based
        if (page >= 0 && page < totalPages) {
          pages.add(page);
        }
      } else if (bounds.length === 2) {
        // Page range
        const start = Math.max(0, Math.min(bounds[0] - 1, totalPages - 1));
        const end = Math.max(0, Math.min(bounds[1] - 1, totalPages - 1));
        const min = Math.min(start, end);
        const max = Math.max(start, end);
        
        for (let i = min; i <= max; i++) {
          pages.add(i);
        }
      }
    }
    
    return Array.from(pages).sort((a, b) => a - b);
  }

  static async mergePDFs(files, settings, onProgress) {
    try {
      const mergedPdf = await PDFDocument.create();
      let totalProcessed = 0;
      
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        // Update progress
        if (onProgress) {
          onProgress(Math.round((totalProcessed / files.length) * 50));
        }
        
        // Read file
        const arrayBuffer = await this.readFileAsArrayBuffer(file);
        
        // Load PDF
        const pdfDoc = await PDFDocument.load(arrayBuffer);
        const pageCount = pdfDoc.getPageCount();
        
        // Get pages to include
        const pagesToInclude = this.parsePageRange(settings.pageRange, pageCount);
        
        if (pagesToInclude.length === 0) {
          console.warn(`No valid pages found in ${file.name}, skipping`);
          continue;
        }
        
        // Copy pages based on page order setting
        if (settings.pageOrder === 'interleaved') {
          // Interleaved mode: handle page by page across files
          for (let j = 0; j < pagesToInclude.length; j++) {
            const pageIndex = pagesToInclude[j];
            try {
              const [copiedPage] = await mergedPdf.copyPages(pdfDoc, [pageIndex]);
              mergedPdf.addPage(copiedPage);
            } catch (error) {
              console.error(`Error copying page ${pageIndex + 1} from ${file.name}:`, error);
            }
          }
        } else {
          // Sequential mode: add all pages from current file
          try {
            const copiedPages = await mergedPdf.copyPages(pdfDoc, pagesToInclude);
            copiedPages.forEach(page => mergedPdf.addPage(page));
          } catch (error) {
            console.error(`Error copying pages from ${file.name}:`, error);
          }
        }
        
        totalProcessed++;
        
        // Update progress
        if (onProgress) {
          onProgress(50 + Math.round((totalProcessed / files.length) * 45));
        }
      }
      
      // Set document properties
      mergedPdf.setTitle('Merged Document');
      mergedPdf.setAuthor('PDF Merger Tool');
      mergedPdf.setSubject('Merged PDF files');
      mergedPdf.setKeywords(['merged', 'pdf', 'combined']);
      mergedPdf.setProducer('TCU PDF Merger');
      mergedPdf.setCreator('TCU PDF Merger');
      mergedPdf.setCreationDate(new Date());
      mergedPdf.setModificationDate(new Date());
      
      // Final progress update
      if (onProgress) {
        onProgress(95);
      }
      
      // Save merged PDF with compression
      const saveOptions = {
        useObjectStreams: true,
        addDefaultPage: false,
      };
      
      // Apply compression if enabled
      if (settings.compressionLevel > 0) {
        saveOptions.useObjectStreams = true;
      }
      
      const mergedPdfBytes = await mergedPdf.save(saveOptions);
      
      // Final progress
      if (onProgress) {
        onProgress(100);
      }
      
      // Download the file
      const blob = new Blob([mergedPdfBytes], { type: 'application/pdf' });
      const filename = settings.outputName.endsWith('.pdf') 
        ? settings.outputName 
        : `${settings.outputName}.pdf`;
      
      saveAs(blob, filename);
      
      return true;
    } catch (error) {
      console.error('Error merging PDFs:', error);
      throw error;
    }
  }

  static readFileAsArrayBuffer(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsArrayBuffer(file);
    });
  }

  static formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
}