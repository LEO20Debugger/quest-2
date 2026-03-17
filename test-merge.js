const { PDFDocument } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

async function mergePdfs(pdfBuffers) {
  const mergedPdf = await PDFDocument.create();

  for (const pdfBuffer of pdfBuffers) {
    const pdf = await PDFDocument.load(pdfBuffer);
    const pageIndices = pdf.getPageIndices();
    const copiedPages = await mergedPdf.copyPages(pdf, pageIndices);
    copiedPages.forEach((page) => mergedPdf.addPage(page));
  }

  return Buffer.from(await mergedPdf.save());
}

async function run() {
  const sampleDir = path.join(__dirname, 'sample-pdfs');
  const pdfAPath = path.join(sampleDir, 'document-a-10pages.pdf');
  const pdfBPath = path.join(sampleDir, 'document-b-3pages.pdf');

  if (!fs.existsSync(pdfAPath) || !fs.existsSync(pdfBPath)) {
    console.log('❌ Sample PDFs not found. Run: npm run create-samples');
    return;
  }

  const pdfA = fs.readFileSync(pdfAPath);
  const pdfB = fs.readFileSync(pdfBPath);

  // Show info
  const docA = await PDFDocument.load(pdfA);
  const docB = await PDFDocument.load(pdfB);
  console.log('📄 Document A pages:', docA.getPageCount());
  console.log('📄 Document B pages:', docB.getPageCount());
  console.log('📄 Total pages to merge:', docA.getPageCount() + docB.getPageCount());

  // Merge
  console.log('\nMerging PDFs...');
  const merged = await mergePdfs([pdfA, pdfB]);

  const outputPath = path.join(__dirname, 'merged-output.pdf');
  fs.writeFileSync(outputPath, merged);

  // Verify
  const mergedDoc = await PDFDocument.load(merged);
  console.log('✅ Merge successful!');
  console.log('📄 Merged PDF pages:', mergedDoc.getPageCount());
  console.log('💾 Saved to:', outputPath);
}

run().catch(console.error);