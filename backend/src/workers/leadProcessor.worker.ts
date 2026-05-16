import { Worker, Job } from 'bullmq';
import { redisConnection } from '../config/redis';
import { LEAD_QUEUE_NAME, LeadJobPayload } from '../queues/leadQueue';
import { LeadRepository } from '../repositories/LeadRepository';
import { ReportRepository } from '../repositories/ReportRepository';
import { ScraperService } from '../services/scraper/scraper.service';
import { AIService } from '../services/ai/groq.service';
import { PdfService } from '../services/pdf/pdf.service';
import { EmailService } from '../services/email/email.service';
import { JobStatus, ReportStatus } from '../types/enums';
import { logger } from '../core/logger/logger';

const leadRepository = new LeadRepository();
const reportRepository = new ReportRepository();
const scraperService = new ScraperService();
const aiService = new AIService();
const pdfService = new PdfService();
const emailService = new EmailService();

export const processLeadEnrichmentPipeline = async (job: Job<LeadJobPayload>) => {
  const { leadId } = job.data;
  logger.info(`[Pipeline] Initiating pipeline for Lead: ${leadId}`);

  const lead = await leadRepository.getLeadById(leadId);
  if (!lead) throw new Error(`Lead ${leadId} not found`);

  try {
    // 1. Scraping Stage
    await leadRepository.updateLeadStatus(leadId, JobStatus.SCRAPING);
    await job.updateProgress(10);
    logger.info(`[Pipeline: ${leadId}] Step 1: Scraping website...`);
    const scrapedData = await scraperService.scrapeAndEnrich(lead.companyUrl);
    await job.updateProgress(30);

    // 2. AI Analysis Stage
    await leadRepository.updateLeadStatus(leadId, JobStatus.AI_ANALYZING);
    logger.info(`[Pipeline: ${leadId}] Step 2: AI Enrichment...`);
    const aiReport = await aiService.generateAuditReport(scrapedData);
    
    // Save preliminary report metadata to DB
    const report = await reportRepository.createReport({
      leadId: lead._id as any,
      status: ReportStatus.GENERATING,
      aiMetadata: {
        seoScore: aiReport.finalScore,
        uiScore: aiReport.finalScore,
      },
      generatedContent: aiReport
    });
    await leadRepository.attachReport(leadId, report._id as any);
    await job.updateProgress(60);

    // 3. PDF Generation Stage
    await leadRepository.updateLeadStatus(leadId, JobStatus.GENERATING_PDF);
    logger.info(`[Pipeline: ${leadId}] Step 3: Generating PDF...`);
    const pdfPath = await pdfService.generateAuditPdf(aiReport, scrapedData);
    
    await reportRepository.updateReportStatus(report._id as any, ReportStatus.READY, pdfPath);
    await job.updateProgress(80);

    // 4. Email Sending Stage
    await leadRepository.updateLeadStatus(leadId, JobStatus.SENDING_EMAIL);
    logger.info(`[Pipeline: ${leadId}] Step 4: Dispatching Email...`);
    await emailService.sendAuditEmail(lead, pdfPath);
    await job.updateProgress(95);

    // 5. Completion
    await leadRepository.updateLeadStatus(leadId, JobStatus.COMPLETED);
    logger.info(`[Pipeline: ${leadId}] Fully completed successfully!`);
    await job.updateProgress(100);

    return { success: true, leadId, pdfPath };

  } catch (error: any) {
    logger.error(`[Pipeline: ${leadId}] Encountered error: ${error.message}`);
    throw error; // Let BullMQ catch it and fire the 'failed' event
  }
};

export const startLeadProcessorWorker = () => {
  logger.info(`Starting Orchestrator BullMQ worker for: ${LEAD_QUEUE_NAME}`);

  const worker = new Worker<LeadJobPayload>(
    LEAD_QUEUE_NAME,
    async (job: Job<LeadJobPayload>) => {
      return await processLeadEnrichmentPipeline(job);
    },
    {
      connection: redisConnection,
      concurrency: 3, 
    }
  );

  worker.on('failed', async (job: Job | undefined, err: Error) => {
    if (job) {
      const { leadId } = job.data;
      if (job.attemptsMade >= (job.opts.attempts || 3)) {
        logger.error(`[Job ${job.id}] Dead lettered. Max retries exhausted.`);
        await leadRepository.updateLeadStatus(leadId, JobStatus.FAILED, err.message);
      } else {
        logger.warn(`[Job ${job.id}] Failed. Retrying... (${job.attemptsMade}/${job.opts.attempts})`);
        await leadRepository.updateRetryCount(leadId, 1);
      }
    }
  });

  worker.on('error', (err) => logger.error('Worker engine error:', err));

  return worker;
};
