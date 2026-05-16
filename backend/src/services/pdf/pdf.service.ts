import puppeteer from 'puppeteer';
import { logger } from '../../core/logger/logger';
import { AIAuditReport } from '../ai/ai.types';
import { EnrichmentData } from '../scraper/types';
import { buildHtmlReport } from '../../templates/report/template.builder';
import { savePdfLocally } from './storage.helper';

export class PdfService {
  async generateAuditPdf(audit: AIAuditReport, data: EnrichmentData): Promise<string> {
    logger.info(`Generating PDF report for ${data.companyName}`);
    
    let browser;
    try {
      browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
      });

      const page = await browser.newPage();
      
      const htmlContent = buildHtmlReport(audit, data);

      await page.setContent(htmlContent, { waitUntil: 'networkidle0' });

      await page.emulateMediaType('screen');

      const pdfBuffer = await page.pdf({
        format: 'A4',
        printBackground: true,
        margin: { top: 0, right: 0, bottom: 0, left: 0 },
      });

      const filePath = await savePdfLocally(Buffer.from(pdfBuffer), data.companyName);
      
      logger.info(`Successfully generated and saved PDF at ${filePath}`);
      return filePath;

    } catch (error: any) {
      logger.error(`Failed to generate PDF for ${data.companyName}: ${error.message}`);
      throw new Error(`PDF Generation failed: ${error.message}`);
    } finally {
      if (browser) {
        await browser.close();
      }
    }
  }
}
