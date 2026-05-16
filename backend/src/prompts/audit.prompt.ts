import { EnrichmentData } from '../services/scraper/types';

export const buildAuditPrompt = (data: EnrichmentData): string => {
  return `
Analyze the following company data and generate the audit.

COMPANY NAME: ${data.companyName}
DESCRIPTION: ${data.description}

TECHNICAL & SEO CONTEXT:
- Has Title: ${data.seoObservations.hasTitle} (Length: ${data.seoObservations.titleLength})
- Has Meta Description: ${data.seoObservations.hasMetaDescription}
- Missing Image Alt Tags: ${data.seoObservations.missingAltTags}
- H1 Tags Found: ${data.seoObservations.h1Count}
- Detected Tech Stack: ${data.extractedContent.techStack.join(', ') || 'Unknown'}

WEBSITE CONTENT PARAGRAPHS:
${data.extractedContent.paragraphs.slice(0, 10).join('\\n')}

SERVICES / HEADINGS MENTIONED:
${data.extractedContent.headings.h2.join(', ')}

REQUIREMENT:
Return ONLY a JSON object exactly matching this schema:
{
  "businessSummary": "2-3 sentences max",
  "industryAnalysis": "Brief context of their space",
  "seoObservations": ["observation 1", "observation 2"],
  "uxObservations": ["observation 1", "observation 2"],
  "aiOpportunities": ["opportunity 1", "opportunity 2"],
  "automationSuggestions": ["suggestion 1", "suggestion 2"],
  "growthRecommendations": ["recommendation 1", "recommendation 2"],
  "finalScore": 85
}
`;
};
