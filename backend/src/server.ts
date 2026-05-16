import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env';
import { connectDB } from './config/db';
import { logger } from './core/logger/logger';

const app = express();

app.use(helmet());
app.use(cors({ origin: env.FRONTEND_URL }));
app.use(express.json());

app.use((req, res, next) => {
  logger.info(`${req.method} ${req.url}`);
  next();
});

import leadRoutes from './api/routes/lead.routes';

app.get('/health', (req, res) => res.status(200).json({ status: 'UP' }));
app.use('/api/leads', leadRoutes);
import { startLeadProcessorWorker } from './workers/leadProcessor.worker';

const start = async () => {
  await connectDB();
  
  // Start the BullMQ background worker
  startLeadProcessorWorker();
  
  app.listen(env.PORT, () => {
    logger.info(`Server running on port ${env.PORT} in ${env.NODE_ENV} mode`);
  });
};

start();
