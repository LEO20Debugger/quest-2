import { Injectable, BadRequestException } from '@nestjs/common';
import { PDFDocument } from 'pdf-lib';

@Injectable()
export class PdfMergerService {
  async mergePdfs(pdfBuffers: Buffer[]): Promise<Buffer> {
    if (!pdfBuffers || pdfBuffers.length < 2) {
      throw new BadRequestException('At least two PDF files are required for merging');
    }

    try {
      // Create a new PDF document
      const mergedPdf = await PDFDocument.create();

      // Process each PDF buffer
      for (const pdfBuffer of pdfBuffers) {
        // Load the PDF from buffer
        const pdf = await PDFDocument.load(pdfBuffer);
        
        // Get all page indices
        const pageIndices = pdf.getPageIndices();
        
        // Copy pages from source PDF to merged PDF
        const copiedPages = await mergedPdf.copyPages(pdf, pageIndices);
        
        // Add each copied page to the merged document
        copiedPages.forEach((page) => {
          mergedPdf.addPage(page);
        });
      }

      // Serialize the merged PDF to bytes
      const mergedPdfBytes = await mergedPdf.save();
      
      return Buffer.from(mergedPdfBytes);
    } catch (error) {
      throw new BadRequestException(`Failed to merge PDFs: ${error.message}`);
    }
  }

  async getPdfInfo(pdfBuffer: Buffer): Promise<{ pageCount: number; title?: string }> {
    try {
      const pdf = await PDFDocument.load(pdfBuffer);
      const pageCount = pdf.getPageCount();
      const title = pdf.getTitle();
      
      return { pageCount, title };
    } catch (error) {
      throw new BadRequestException(`Failed to read PDF info: ${error.message}`);
    }
  }
}