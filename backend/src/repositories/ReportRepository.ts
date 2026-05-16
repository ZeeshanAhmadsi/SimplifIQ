import { Report, IReport } from '../models/Report';
import { ReportStatus } from '../types/enums';
import { Types } from 'mongoose';

export class ReportRepository {
  async createReport(data: Partial<IReport>): Promise<IReport> {
    const report = new Report(data);
    return await report.save();
  }

  async updateReportStatus(id: string | Types.ObjectId, status: ReportStatus, pdfUrl?: string): Promise<IReport | null> {
    const update: any = { $set: { status } };
    if (pdfUrl) update.$set.pdfUrl = pdfUrl;
    
    return await Report.findByIdAndUpdate(id, update, { new: true }).exec();
  }

  async getReportByLeadId(leadId: string | Types.ObjectId): Promise<IReport | null> {
    return await Report.findOne({ leadId }).lean().exec();
  }
}
