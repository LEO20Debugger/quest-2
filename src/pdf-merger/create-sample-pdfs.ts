import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import * as fs from 'fs';
import * as path from 'path';

async function createSamplePdfs() {
  // Create sample directory
  const sampleDir = path.join(process.cwd(), 'sample-pdfs');
  if (!fs.existsSync(sampleDir)) {
    fs.mkdirSync(sampleDir);
  }

  // Create 10-page PDF (A)
  const pdfA = await PDFDocument.create();
  const font = await pdfA.embedFont(StandardFonts.Helvetica);
  
  for (let i = 1; i <= 10; i++) {
    const page = pdfA.addPage([600, 800]);
    page.drawText(`Document A - Page ${i}`, {
      x: 50,
      y: 750,
      size: 24,
      font,
      color: rgb(0, 0, 0),
    });
    
    page.drawText(`This is page ${i} of the first document.`, {
      x: 50,
      y: 700,
      size: 14,
      font,
      color: rgb(0.2, 0.2, 0.2),
    });
    
    page.drawText(`Content for testing PDF merging functionality.`, {
      x: 50,
      y: 650,
      size: 12,
      font,
      color: rgb(0.4, 0.4, 0.4),
    });
  }

  // Create 3-page PDF (B)
  const pdfB = await PDFDocument.create();
  
  for (let i = 1; i <= 3; i++) {
    const page = pdfB.addPage([600, 800]);
    page.drawText(`Document B - Page ${i}`, {
      x: 50,
      y: 750,
      size: 24,
      font,
      color: rgb(0, 0, 0.8),
    });
    
    page.drawText(`This is page ${i} of the second document.`, {
      x: 50,
      y: 700,
      size: 14,
      font,
      color: rgb(0.2, 0.2, 0.6),
    });
    
    page.drawText(`Additional content for comprehensive testing.`, {
      x: 50,
      y: 650,
      size: 12,
      font,
      color: rgb(0.4, 0.4, 0.8),
    });
  }

  // Save PDFs
  const pdfABytes = await pdfA.save();
  const pdfBBytes = await pdfB.save();

  fs.writeFileSync(path.join(sampleDir, 'document-a-10pages.pdf'), pdfABytes);
  fs.writeFileSync(path.join(sampleDir, 'document-b-3pages.pdf'), pdfBBytes);

  console.log('Sample PDFs created successfully!');
  console.log('- document-a-10pages.pdf (10 pages)');
  console.log('- document-b-3pages.pdf (3 pages)');
  console.log(`Files saved in: ${sampleDir}`);
}

// Run if called directly
if (require.main === module) {
  createSamplePdfs().catch(console.error);
}

export { createSamplePdfs };