import { Controller, Get, Post, Query } from '@nestjs/common';
import { AnalyzerService } from './analyzer.service';

@Controller('analyzer')
export class AnalyzerController {
  constructor(
    private readonly analyzerService: AnalyzerService,
  ) {}

  @Get('logs')
  async getLogs(
    @Query('trackingId') trackingId: string,
  ) {
    return this.analyzerService.getLogs(trackingId);
  }

  @Post('analyze')
  async analyze(
    @Query('trackingId') trackingId: string,
  ) {
    return this.analyzerService.analyze(trackingId);
  }
}