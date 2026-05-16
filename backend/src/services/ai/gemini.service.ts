import { GoogleGenerativeAI } from '@google/generative-ai';
import { env } from '../../config/env';
import { logger } from '../../core/logger/logger';
import { EnrichmentData } from '../scraper/types';
import { aiAuditSchema, AIAuditReport } from './ai.types';
import { SYSTEM_PROMPT, FALLBACK_PROMPT } from '../../prompts/system.prompt';
import { buildAuditPrompt } from '../../prompts/audit.prompt';

const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);

export class GeminiService {
  async generateAuditReport(data: EnrichmentData, attempt = 1): Promise<AIAuditReport> {
    logger.info(\`Generating AI Audit for \${data.companyName} (Attempt \${attempt})\`);
    
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-1.5-pro',
      systemInstruction: attempt === 1 ? SYSTEM_PROMPT : FALLBACK_PROMPT,
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.2, 
      }
    });

    const userPrompt = buildAuditPrompt(data);

    try {
      const result = await Promise.race([
        model.generateContent(userPrompt),
        new Promise<never>((_, reject) => 
          setTimeout(() => reject(new Error('Gemini API Timeout')), 45000)
        )
      ]);

      const responseText = result.response.text();
      
      let parsedJson: any;
      try {
        parsedJson = JSON.parse(responseText);
      } catch (parseError) {
        logger.error(\`Failed to parse Gemini JSON output: \${responseText}\`);
        throw new Error('Invalid JSON format returned from AI');
      }

      const validatedAudit = aiAuditSchema.parse(parsedJson);
      
      logger.info(\`AI Audit successfully generated and validated for \${data.companyName}\`);
      return validatedAudit;
      
    } catch (error: any) {
      logger.error(\`AI Generation failed on attempt \${attempt}: \${error.message}\`);
      
      if (attempt < 2) {
        logger.warn(\`Retrying AI generation for \${data.companyName} with fallback...\`);
        return this.generateAuditReport(data, attempt + 1);
      }
      
      throw new Error(\`AI Audit Generation failed definitively: \${error.message}\`);
    }
  }
}
