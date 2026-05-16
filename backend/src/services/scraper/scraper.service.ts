import { chromium, Browser } from 'playwright';
import { CheerioParser } from './cheerio.parser';
import { normalizeUrl, extractDomain } from '../../utils/url.helpers';
import { EnrichmentData } from './types';
import { logger } from '../../core/logger/logger';

export class ScraperService {
  async scrapeAndEnrich(rawUrl: string): Promise<EnrichmentData> {
    const url = normalizeUrl(rawUrl);
    logger.info(`Starting enterprise scrape for ${url}`);

    let browser: Browser | null = null;
    let htmlContent = '';

    try {
      browser = await chromium.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--ignore-certificate-errors'],
      });

      const context = await browser.newContext({
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36',
        ignoreHTTPSErrors: true,
      });

      const page = await context.newPage();

      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      
      await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {
        logger.warn(`Network idle timeout reached for ${url}, proceeding with current DOM.`);
      });

      htmlContent = await page.content();
    } catch (error: any) {
      logger.error(`Playwright scraping failed for ${url}: ${error.message}`);
      throw new Error(`Failed to scrape website: ${error.message}`);
    } finally {
      if (browser) await browser.close();
    }

    const { extracted, seo } = CheerioParser.parse(htmlContent);

    const companyName = extractDomain(url);
    const description = extracted.metaDescription || (extracted.paragraphs[0] ? extracted.paragraphs[0].substring(0, 200) : 'No description found');
    
    const industryGuess = null; 
    const services: string[] = [];

    const enrichmentData: EnrichmentData = {
      companyName,
      description,
      industryGuess,
      seoObservations: seo,
      services,
      extractedContent: extracted,
    };

    logger.info(`Successfully extracted and normalized data for ${url}`);
    return enrichmentData;
  }
}
