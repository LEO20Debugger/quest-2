import { Module } from '@nestjs/common';
import { PdfMergerModule } from './pdf-merger/pdf-merger.module';

@Module({
  imports: [PdfMergerModule],
})
export class AppModule {}