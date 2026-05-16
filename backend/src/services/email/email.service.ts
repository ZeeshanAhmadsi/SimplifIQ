import { Resend } from 'resend';
import fs from 'fs/promises';
import { env } from '../../config/env';
import { logger } from '../../core/logger/logger';
import { ILead } from '../../models/Lead';
import { buildAuditEmailHtml } from '../../templates/email/audit.email.builder';
import { EmailLogRepository } from '../../repositories/EmailLogRepository';
import { EmailStatus } from '../../types/enums';

const resend = new Resend(env.RESEND_API_KEY);
const emailLogRepository = new EmailLogRepository();

export class EmailService {
  async sendAuditEmail(lead: ILead, pdfPath: string, maxRetries = 3): Promise<void> {
    logger.info(`Initiating email dispatch for ${lead.email}`);
    
    let pdfBuffer: Buffer;
    try {
      pdfBuffer = await fs.readFile(pdfPath);
    } catch (err) {
      logger.error(`Could not read PDF file at ${pdfPath}:`, err);
      throw new Error('Failed to attach PDF to email');
    }

    const htmlContent = buildAuditEmailHtml(lead);

    const emailLog = await emailLogRepository.saveEmailLog({
      leadId: lead._id as any,
      recipient: lead.email,
      subject: 'Your Strategic Audit Report is Ready',
    });

    let attempt = 1;
    while (attempt <= maxRetries) {
      try {
        const { data, error } = await resend.emails.send({
          from: 'Audit Reports <onboarding@resend.dev>', 
          to: lead.email,
          subject: 'Your Strategic Audit Report is Ready',
          html: htmlContent,
          attachments: [
            {
              filename: 'Strategic_Audit_Report.pdf',
              content: pdfBuffer,
            }
          ]
        });

        if (error) {
          throw new Error(error.message);
        }

        await emailLogRepository.updateEmailStatus(
          emailLog._id as any, 
          EmailStatus.SENT, 
          data?.id
        );
        logger.info(`Successfully sent email to ${lead.email} (Provider ID: ${data?.id})`);
        
        await fs.unlink(pdfPath).catch(e => logger.warn(`Failed to cleanup PDF ${pdfPath}:`, e));
        return;

      } catch (err: any) {
        logger.error(`Email dispatch failed (Attempt ${attempt}/${maxRetries}): ${err.message}`);
        
        if (attempt === maxRetries) {
          await emailLogRepository.updateEmailStatus(
            emailLog._id as any, 
            EmailStatus.FAILED, 
            undefined, 
            err.message
          );
          throw new Error(`Failed to send email to ${lead.email} after ${maxRetries} attempts.`);
        }
        
        await new Promise(res => setTimeout(res, 2000 * attempt));
        attempt++;
      }
    }
  }
}
