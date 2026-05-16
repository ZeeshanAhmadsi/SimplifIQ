import Groq from 'groq-sdk';
import { env } from '../../config/env';
import { logger } from '../../core/logger/logger';
import { EnrichmentData } from '../scraper/types';
import { aiAuditSchema, AIAuditReport } from './ai.types';
import { SYSTEM_PROMPT, FALLBACK_PROMPT } from '../../prompts/system.prompt';
import { buildAuditPrompt } from '../../prompts/audit.prompt';

const groq = new Groq({ apiKey: env.GROQ_API_KEY });

export class AIService {
  async generateAuditReport(data: EnrichmentData, attempt = 1): Promise<AIAuditReport> {
    logger.info(`Generating AI Audit for ${data.companyName} with Groq (Attempt ${attempt})`);
    
    const userPrompt = buildAuditPrompt(data);

    try {
      const result = await Promise.race([
        groq.chat.completions.create({
          messages: [
            { role: 'system', content: attempt === 1 ? SYSTEM_PROMPT : FALLBACK_PROMPT },
            { role: 'user', content: userPrompt }
          ],
          model: 'llama3-70b-8192',
          response_format: { type: 'json_object' },
          temperature: 0.2,
        }),
        new Promise<never>((_, reject) => 
          setTimeout(() => reject(new Error('Groq API Timeout')), 20000)
        )
      ]);

      const responseText = (result as any).choices[0]?.message?.content || '{}';
      
      let parsedJson: any;
      try {
        parsedJson = JSON.parse(responseText);
      } catch (parseError) {
        logger.error(`Failed to parse Groq JSON output: ${responseText}`);
        throw new Error('Invalid JSON format returned from AI');
      }

      const validatedAudit = aiAuditSchema.parse(parsedJson);
      
      logger.info(`AI Audit successfully generated and validated for ${data.companyName}`);
      return validatedAudit;
      
    } catch (error: any) {
      logger.error(`AI Generation failed on attempt ${attempt}: ${error.message}`);
      
      if (attempt < 2) {
        logger.warn(`Retrying AI generation for ${data.companyName} with fallback...`);
        return this.generateAuditReport(data, attempt + 1);
      }
      
      throw new Error(`AI Audit Generation failed definitively: ${error.message}`);
    }
  }
}
