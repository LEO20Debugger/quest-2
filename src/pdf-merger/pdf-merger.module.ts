import { Module } from '@nestjs/common';
import { PdfMergerController } from './pdf-merger.controller';
import { PdfMergerService } from './pdf-merger.service';

@Module({
  controllers: [PdfMergerController],
  providers: [PdfMergerService],
})
export class PdfMergerModule {}