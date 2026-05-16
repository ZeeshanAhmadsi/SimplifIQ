import { z } from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().default('3000'),
  MONGO_URI: z.string().url().default('mongodb://localhost:27017/lead-audit'),
  REDIS_URL: z.string().url().default('redis://localhost:6379'),
  GROQ_API_KEY: z.string().default('test_key'),
  RESEND_API_KEY: z.string().default('test_key'),
  FRONTEND_URL: z.string().url().default('http://localhost:5173'),
});

export const env = envSchema.parse(process.env);
