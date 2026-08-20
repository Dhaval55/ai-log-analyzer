import { Injectable } from '@nestjs/common';
import { GoogleGenerativeAI } from '@google/generative-ai';

@Injectable()
export class AiService {
  private readonly model;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not configured');
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    this.model = genAI.getGenerativeModel({
      model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
    });
  }

  async analyzeLogs(trackingId: string, logs: any[]) {
    const prompt = `
You are a production incident analysis AI.

Analyze the following application logs for tracking ID:
${trackingId}

Your job is to identify the actual production problem.

Analyze:

1. First failure
2. Primary error
3. Failed service
4. Failed API
5. Complete failure timeline
6. Root cause
7. Impact
8. Retry behaviour
9. Whether the issue is:
   - application
   - downstream
   - network
   - timeout
   - database
   - authentication
10. Recommended next actions

IMPORTANT:
- Do not invent information.
- Only use evidence present in the logs.
- If root cause cannot be determined, say "Insufficient evidence".
- Return ONLY valid JSON.

Expected JSON structure:

{
  "severity": "LOW | MEDIUM | HIGH | CRITICAL",
  "summary": "",
  "firstFailure": "",
  "primaryError": "",
  "failedService": "",
  "failedApi": "",
  "rootCause": "",
  "impact": "",
  "retryBehaviour": "",
  "timeline": [
    {
      "timestamp": "",
      "event": ""
    }
  ],
  "recommendations": []
}

Logs:

${JSON.stringify(logs, null, 2)}
`;

    const result = await this.model.generateContent(prompt);

    const text = result.response.text();

    return JSON.parse(text);
  }
}