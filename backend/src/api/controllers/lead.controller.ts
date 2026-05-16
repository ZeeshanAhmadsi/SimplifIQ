import { Request, Response } from 'express';
import { LeadService } from '../../services/lead.service';
import { asyncHandler } from '../../core/utils/asyncHandler';

export class LeadController {
  constructor(private leadService: LeadService) {}

  submitLead = asyncHandler(async (req: Request, res: Response) => {
    const result = await this.leadService.processNewLead(req.body);

    res.status(202).json({
      success: true,
      message: 'Lead received and processing started',
      data: result,
    });
  });
}
