import { Worker, Job } from 'bullmq';
import { redisConnection } from '../config/redis';
import { LEAD_QUEUE_NAME, LeadJobPayload } from '../queues/leadQueue';
import { processLeadEnrichment } from '../jobs/leadEnrichmentJob';
import { LeadRepository } from '../repositories/LeadRepository';
import { JobStatus } from '../types/enums';
import { logger } from '../core/logger/logger';

const leadRepository = new LeadRepository();

export const startLeadWorker = () => {
  logger.info(`Starting BullMQ worker for queue: ${LEAD_QUEUE_NAME}`);

  const worker = new Worker<LeadJobPayload>(
    LEAD_QUEUE_NAME,
    async (job: Job<LeadJobPayload>) => {
      return await processLeadEnrichment(job);
    },
    {
      connection: redisConnection,
      concurrency: 5, 
      limiter: {
        max: 100,
        duration: 60000, 
      }
    }
  );

  worker.on('completed', (job: Job) => {
    logger.info(`Job ${job.id} has completed successfully`);
  });

  worker.on('failed', async (job: Job | undefined, err: Error) => {
    if (job) {
      logger.error(`Job ${job.id} failed with error: ${err.message}`);
      
      if (job.attemptsMade >= (job.opts.attempts || 3)) {
        logger.error(`Job ${job.id} exhausted all retries and is dead.`);
        await leadRepository.updateLeadStatus(job.data.leadId, JobStatus.FAILED, err.message);
      } else {
        logger.warn(`Job ${job.id} failed. Attempt ${job.attemptsMade}. Retrying...`);
        await leadRepository.updateRetryCount(job.data.leadId, 1);
      }
    } else {
      logger.error('Worker error:', err);
    }
  });

  worker.on('error', (err) => {
    logger.error('Redis connection or worker crash:', err);
  });

  return worker;
};
