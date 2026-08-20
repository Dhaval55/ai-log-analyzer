import { Module } from '@nestjs/common';
import { AnalyzerController } from './analyzer.controller';
import { AnalyzerService } from './analyzer.service';
import { OpensearchModule } from '../opensearch/opensearch.module';
import { AiModule } from '../ai/ai.module';

@Module({
  imports: [
    OpensearchModule,
    AiModule,
  ],
  controllers: [AnalyzerController],
  providers: [AnalyzerService],
})
export class AnalyzerModule {}