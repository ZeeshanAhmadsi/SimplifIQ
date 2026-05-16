import mongoose, { Schema, Document } from 'mongoose';
import { EmailStatus } from '../types/enums';

export interface IEmailLog extends Document {
  leadId: mongoose.Types.ObjectId;
  recipient: string;
  subject: string;
  status: EmailStatus;
  providerId?: string;
  errorMessage?: string;
  sentAt?: Date;
  createdAt: Date;
}

const EmailLogSchema = new Schema<IEmailLog>(
  {
    leadId: { type: Schema.Types.ObjectId, ref: 'Lead', required: true, index: true },
    recipient: { type: String, required: true },
    subject: { type: String, required: true },
    status: { type: String, enum: Object.values(EmailStatus), default: EmailStatus.QUEUED },
    providerId: { type: String },
    errorMessage: { type: String },
    sentAt: { type: Date },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const EmailLog = mongoose.model<IEmailLog>('EmailLog', EmailLogSchema);
