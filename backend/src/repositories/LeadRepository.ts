import { Lead, ILead } from '../models/Lead';
import { JobStatus } from '../types/enums';
import { Types } from 'mongoose';

export class LeadRepository {
  async createLead(data: Partial<ILead>): Promise<ILead> {
    const lead = new Lead(data);
    return await lead.save();
  }

  async getLeadById(id: string | Types.ObjectId): Promise<ILead | null> {
    return await Lead.findById(id).lean().exec();
  }

  async updateLeadStatus(id: string | Types.ObjectId, status: JobStatus, errorLog?: string): Promise<ILead | null> {
    const update: any = { $set: { status } };
    if (errorLog) {
      update.$push = { errorLogs: errorLog };
    }
    return await Lead.findByIdAndUpdate(id, update, { new: true }).exec();
  }

  async updateRetryCount(id: string | Types.ObjectId, increment: number = 1): Promise<ILead | null> {
    return await Lead.findByIdAndUpdate(id, { $inc: { retryCount: increment } }, { new: true }).exec();
  }

  async attachReport(id: string | Types.ObjectId, reportId: Types.ObjectId): Promise<ILead | null> {
    return await Lead.findByIdAndUpdate(id, { $set: { reportId } }, { new: true }).exec();
  }
}
