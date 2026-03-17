import {
  Controller,
  Post,
  UploadedFiles,
  UseInterceptors,
  Res,
  BadRequestException,
  Get,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { Response } from 'express';
import { PdfMergerService } from './pdf-merger.service';

@Controller('pdf-merger')
export class PdfMergerController {
  constructor(private readonly pdfMergerService: PdfMergerService) {}

  @Get()
  getInfo() {
    return {
      message: 'PDF Merger Service',
      endpoints: {
        merge: 'POST /pdf-merger/merge - Upload multiple PDF files to merge',
        info: 'POST /pdf-merger/info - Get information about uploaded PDF files',
      },
    };
  }

  @Post('merge')
  @UseInterceptors(FilesInterceptor('pdfs', 10))
  async mergePdfs(
    @UploadedFiles() files: Express.Multer.File[],
    @Res() res: Response,
  ) {
    if (!files || files.length < 2) {
      throw new BadRequestException('Please upload at least 2 PDF files');
    }

    // Validate that all files are PDFs
    const invalidFiles = files.filter(
      (file) => file.mimetype !== 'application/pdf',
    );
    if (invalidFiles.length > 0) {
      throw new BadRequestException('All uploaded files must be PDF format');
    }

    try {
      // Extract buffers from uploaded files
      const pdfBuffers = files.map((file) => file.buffer);

      // Merge PDFs
      const mergedPdfBuffer = await this.pdfMergerService.mergePdfs(pdfBuffers);

      // Set response headers for file download
      res.set({
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="merged-document.pdf"',
        'Content-Length': mergedPdfBuffer.length.toString(),
      });

      // Send the merged PDF
      res.send(mergedPdfBuffer);
    } catch (error) {
      throw new BadRequestException(`Merge failed: ${error.message}`);
    }
  }

  @Post('info')
  @UseInterceptors(FilesInterceptor('pdfs', 10))
  async getPdfInfo(@UploadedFiles() files: Express.Multer.File[]) {
    if (!files || files.length === 0) {
      throw new BadRequestException('Please upload at least 1 PDF file');
    }

    const results = [];
    let totalPages = 0;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      
      if (file.mimetype !== 'application/pdf') {
        throw new BadRequestException(`File ${file.originalname} is not a PDF`);
      }

      try {
        const info = await this.pdfMergerService.getPdfInfo(file.buffer);
        totalPages += info.pageCount;
        
        results.push({
          filename: file.originalname,
          size: file.size,
          pageCount: info.pageCount,
          title: info.title,
        });
      } catch (error) {
        throw new BadRequestException(
          `Failed to process ${file.originalname}: ${error.message}`,
        );
      }
    }

    return {
      files: results,
      totalFiles: files.length,
      totalPages,
      message: `Ready to merge ${files.length} PDF files with ${totalPages} total pages`,
    };
  }
}