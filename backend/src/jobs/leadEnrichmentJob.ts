import { Job } from 'bullmq';
import { LeadJobPayload } from '../queues/leadQueue';
import { LeadRepository } from '../repositories/LeadRepository';
import { JobStatus } from '../types/enums';
import { logger } from '../core/logger/logger';

const leadRepository = new LeadRepository();

export const processLeadEnrichment = async (job: Job<LeadJobPayload>) => {
  const { leadId } = job.data;
  logger.info(`[Job: ${job.id}] Starting enrichment pipeline for Lead: ${leadId}`);

  const lead = await leadRepository.updateLeadStatus(leadId, JobStatus.PROCESSING);
  if (!lead) {
    throw new Error(`Lead ${leadId} not found in database`);
  }

  // TODO: Call scraperService
  // TODO: Call aiService
  // TODO: Call pdfService
  // TODO: Call emailService
  logger.info(`[Job: ${job.id}] Executing core pipeline... (Scraping -> AI -> PDF -> Email)`);

  await new Promise(resolve => setTimeout(resolve, 2000));

  await leadRepository.updateLeadStatus(leadId, JobStatus.COMPLETED);
  logger.info(`[Job: ${job.id}] Pipeline completed successfully for Lead: ${leadId}`);

  return { success: true, leadId };
};
