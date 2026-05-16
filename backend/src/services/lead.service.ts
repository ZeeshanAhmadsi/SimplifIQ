import { LeadRepository } from '../repositories/LeadRepository';
import { CreateLeadInput } from '../api/validators/lead.validator';
import { Queue } from 'bullmq';
import { env } from '../config/env';

export class LeadService {
  private leadQueue: Queue;
  
  constructor(private leadRepository: LeadRepository) {
    this.leadQueue = new Queue('lead-enrichment', {
      connection: { url: env.REDIS_URL },
    });
  }

  async processNewLead(input: CreateLeadInput) {
    const lead = await this.leadRepository.createLead({
      name: input.name,
      email: input.email,
      companyUrl: input.companyUrl,
    });

    const job = await this.leadQueue.add('process-lead', { leadId: lead._id.toString() });

    lead.jobId = job.id;
    await lead.save();

    return {
      leadId: lead._id,
      jobId: job.id,
      status: lead.status,
    };
  }
}
