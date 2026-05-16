import mongoose, { Schema, Document } from 'mongoose';

export interface IJobLog extends Document {
  jobId: string;
  queueName: string;
  status: string;
  attempt: number;
  failedReason?: string;
  stacktrace?: string;
  createdAt: Date;
}

const JobLogSchema = new Schema<IJobLog>(
  {
    jobId: { type: String, required: true, index: true },
    queueName: { type: String, required: true },
    status: { type: String, required: true },
    attempt: { type: Number, default: 1 },
    failedReason: { type: String },
    stacktrace: { type: String },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const JobLog = mongoose.model<IJobLog>('JobLog', JobLogSchema);
