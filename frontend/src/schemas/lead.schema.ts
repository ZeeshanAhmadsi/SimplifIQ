import { z } from 'zod';

export const leadSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid work email'),
  companyUrl: z.string().url('Please enter a valid URL (https://...)'),
});

export type LeadFormData = z.infer<typeof leadSchema>;
