import { Injectable } from '@nestjs/common';
import { OpensearchService } from '../opensearch/opensearch.service';
import { AiService } from '../ai/ai.service';

@Injectable()
export class AnalyzerService {
  constructor(
    private readonly opensearchService: OpensearchService,
    private readonly aiService: AiService,
  ) {}

  async getLogs(trackingId: string) {
    const logs =
      await this.opensearchService.getLogsByTrackingId(trackingId);

    return {
      trackingId,
      count: logs.length,
      logs,
    };
  }

  async analyze(trackingId: string) {
    const logs =
      await this.opensearchService.getLogsByTrackingId(trackingId);

    if (!logs.length) {
      return {
        trackingId,
        message: 'No logs found',
      };
    }

    const analysis =
      await this.aiService.analyzeLogs(
        trackingId,
        logs,
      );

    return {
      trackingId,
      logCount: logs.length,
      analysis,
    };
  }
}