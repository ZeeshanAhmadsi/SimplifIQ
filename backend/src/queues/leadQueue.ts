import { Queue, JobsOptions } from 'bullmq';
import { redisConnection } from '../config/redis';
import { logger } from '../core/logger/logger';

export const LEAD_QUEUE_NAME = 'lead-enrichment-queue';

export const leadQueue = new Queue(LEAD_QUEUE_NAME, {
  connection: redisConnection,
  defaultJobOptions: {
    attempts: 3, 
    backoff: {
      type: 'exponential',
      delay: 5000, 
    },
    removeOnComplete: true, 
    removeOnFail: 1000, 
  },
});

export interface LeadJobPayload {
  leadId: string;
}

export const enqueueLeadJob = async (leadId: string, options?: JobsOptions) => {
  logger.info(`Enqueueing lead enrichment job for Lead: ${leadId}`);
  const job = await leadQueue.add('process-lead', { leadId } as LeadJobPayload, options);
  return job;
};
