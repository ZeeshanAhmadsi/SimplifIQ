import { z } from 'zod';

export const createLeadSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2, 'Name must be at least 2 characters'),
    email: z.string().trim().toLowerCase().email('Invalid email address'),
    companyUrl: z.string().trim().url('Invalid URL format. Must include http/https'),
  }),
});

export type CreateLeadInput = z.infer<typeof createLeadSchema>['body'];
