import { Router } from 'express';
import { LeadController } from '../controllers/lead.controller';
import { LeadService } from '../../services/lead.service';
import { LeadRepository } from '../../repositories/LeadRepository';
import { validate } from '../../core/middlewares/validate';
import { createLeadSchema } from '../validators/lead.validator';

const router = Router();

// Dependency Injection
const leadRepository = new LeadRepository();
const leadService = new LeadService(leadRepository);
const leadController = new LeadController(leadService);

router.post(
  '/',
  validate(createLeadSchema),
  leadController.submitLead
);

export default router;
