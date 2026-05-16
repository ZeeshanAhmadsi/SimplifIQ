import mongoose, { Schema, Document } from 'mongoose';
import { ReportStatus } from '../types/enums';

export interface IReport extends Document {
  leadId: mongoose.Types.ObjectId;
  status: ReportStatus;
  pdfUrl?: string;
  aiMetadata: {
    seoScore?: number;
    uiScore?: number;
    tokensUsed?: number;
    modelUsed?: string;
  };
  generatedContent: any;
  createdAt: Date;
  updatedAt: Date;
}

const ReportSchema = new Schema<IReport>(
  {
    leadId: { type: Schema.Types.ObjectId, ref: 'Lead', required: true, index: true },
    status: { type: String, enum: Object.values(ReportStatus), default: ReportStatus.GENERATING },
    pdfUrl: { type: String },
    aiMetadata: {
      seoScore: Number,
      uiScore: Number,
      tokensUsed: Number,
      modelUsed: String,
    },
    generatedContent: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export const Report = mongoose.model<IReport>('Report', ReportSchema);
