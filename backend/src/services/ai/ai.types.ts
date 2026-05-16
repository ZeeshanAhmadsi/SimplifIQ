import { z } from 'zod';

export const aiAuditSchema = z.object({
  businessSummary: z.string(),
  industryAnalysis: z.string(),
  seoObservations: z.array(z.string()),
  uxObservations: z.array(z.string()),
  aiOpportunities: z.array(z.string()),
  automationSuggestions: z.array(z.string()),
  growthRecommendations: z.array(z.string()),
  finalScore: z.number().min(0).max(100),
});

export type AIAuditReport = z.infer<typeof aiAuditSchema>;
