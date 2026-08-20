import { Injectable, OnModuleInit } from '@nestjs/common';
import { Client } from '@opensearch-project/opensearch';

@Injectable()
export class OpensearchService implements OnModuleInit {
  private client: Client;

  async onModuleInit() {
    this.client = new Client({
      node: 'http://localhost:9200',
    });

    const health = await this.client.cluster.health();

    console.log('OpenSearch connected');
    console.log('Cluster status:', health.body.status);
  }

  async getLogsByTrackingId(trackingId: string) {
    const response = await this.client.search({
      index: 'app-logs',
      body: {
        size: 1000,
        sort: [
          {
            timestamp: {
              order: 'asc',
            },
          },
        ],
        query: {
            match: {
              trackingId: trackingId,
            },
          },
      },
    });

    return response.body.hits.hits.map((hit: any) => hit._source);
  }
}