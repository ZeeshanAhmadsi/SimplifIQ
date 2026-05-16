export interface SEOObservations {
  hasTitle: boolean;
  titleLength: number;
  hasMetaDescription: boolean;
  metaDescriptionLength: number;
  h1Count: number;
  missingAltTags: number;
}

export interface ExtractedContent {
  title: string;
  metaDescription: string;
  headings: { h1: string[]; h2: string[]; h3: string[] };
  paragraphs: string[];
  socialLinks: string[];
  techStack: string[];
}

export interface EnrichmentData {
  companyName: string;
  description: string;
  industryGuess: string | null;
  seoObservations: SEOObservations;
  services: string[];
  extractedContent: ExtractedContent;
}
