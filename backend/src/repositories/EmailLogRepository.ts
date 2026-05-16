import { EmailLog, IEmailLog } from '../models/EmailLog';
import { EmailStatus } from '../types/enums';
import { Types } from 'mongoose';

export class EmailLogRepository {
  async saveEmailLog(data: Partial<IEmailLog>): Promise<IEmailLog> {
    const emailLog = new EmailLog(data);
    return await emailLog.save();
  }

  async updateEmailStatus(id: string | Types.ObjectId, status: EmailStatus, providerId?: string, errorMessage?: string): Promise<IEmailLog | null> {
    const update: any = { $set: { status } };
    if (providerId) update.$set.providerId = providerId;
    if (status === EmailStatus.SENT) update.$set.sentAt = new Date();
    if (errorMessage) update.$set.errorMessage = errorMessage;
    
    return await EmailLog.findByIdAndUpdate(id, update, { new: true }).exec();
  }
}
