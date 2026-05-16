import mongoose, { Schema, Document } from 'mongoose';
import { JobStatus } from '../types/enums';

export interface ILead extends Document {
  name: string;
  email: string;
  companyUrl: string;
  status: JobStatus;
  jobId?: string;
  retryCount: number;
  errorLogs: string[];
  reportId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const LeadSchema = new Schema<ILead>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, index: true },
    companyUrl: { type: String, required: true },
    status: { type: String, enum: Object.values(JobStatus), default: JobStatus.PENDING, index: true },
    jobId: { type: String, index: true },
    retryCount: { type: Number, default: 0 },
    errorLogs: [{ type: String }],
    reportId: { type: Schema.Types.ObjectId, ref: 'Report' },
  },
  { timestamps: true }
);

export const Lead = mongoose.model<ILead>('Lead', LeadSchema);
