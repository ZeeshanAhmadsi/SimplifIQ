import * as cheerio from 'cheerio';
import { ExtractedContent, SEOObservations } from './types';

export class CheerioParser {
  static parse(html: string): { extracted: ExtractedContent; seo: SEOObservations } {
    const $ = cheerio.load(html);

    const title = $('title').text().trim();
    const metaDescription = $('meta[name="description"]').attr('content')?.trim() || '';

    const headings = {
      h1: $('h1').map((_, el) => $(el).text().trim()).get().filter(Boolean),
      h2: $('h2').map((_, el) => $(el).text().trim()).get().filter(Boolean),
      h3: $('h3').map((_, el) => $(el).text().trim()).get().filter(Boolean),
    };

    $('script, style, noscript, nav, footer, iframe, svg').remove();

    const paragraphs = $('p')
      .map((_, el) => $(el).text().trim().replace(/\s+/g, ' '))
      .get()
      .filter(text => text.length > 30); 

    const socialLinks = $('a[href*="linkedin.com"], a[href*="twitter.com"], a[href*="facebook.com"], a[href*="instagram.com"]')
      .map((_, el) => $(el).attr('href'))
      .get();

    const techStack: string[] = [];
    if (html.includes('wp-content')) techStack.push('WordPress');
    if (html.includes('react')) techStack.push('React');
    if (html.includes('next.js') || html.includes('_next')) techStack.push('Next.js');
    if (html.includes('cdn.shopify.com')) techStack.push('Shopify');

    const missingAltTags = $('img:not([alt])').length;

    const seo: SEOObservations = {
      hasTitle: !!title,
      titleLength: title.length,
      hasMetaDescription: !!metaDescription,
      metaDescriptionLength: metaDescription.length,
      h1Count: headings.h1.length,
      missingAltTags,
    };

    const extracted: ExtractedContent = {
      title,
      metaDescription,
      headings,
      paragraphs,
      socialLinks: [...new Set(socialLinks)],
      techStack,
    };

    return { extracted, seo };
  }
}
