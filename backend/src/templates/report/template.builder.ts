import { AIAuditReport } from '../../services/ai/ai.types';
import { EnrichmentData } from '../../services/scraper/types';

export const buildHtmlReport = (audit: AIAuditReport, data: EnrichmentData): string => {
  return \`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Audit Report - \${data.companyName}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap');
    body {
      font-family: 'Inter', sans-serif;
      color: #1f2937;
      background-color: #f9fafb;
    }
    @page {
      margin: 0;
      size: A4;
    }
    .page-break {
      page-break-before: always;
    }
    .print-bg {
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .hero-gradient {
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
    }
  </style>
</head>
<body class="print-bg">
  <!-- TITLE PAGE -->
  <div class="h-[297mm] w-full hero-gradient text-white flex flex-col justify-between p-16">
    <div>
      <h2 class="text-sm uppercase tracking-widest text-gray-400 mb-4">Strategic Technical Audit</h2>
      <div class="w-16 h-1 bg-blue-500 mb-8"></div>
    </div>
    
    <div>
      <h1 class="text-6xl font-bold mb-6">\${data.companyName}</h1>
      <p class="text-2xl font-light text-gray-300 max-w-2xl">\${audit.businessSummary}</p>
    </div>

    <div class="flex justify-between items-end border-t border-gray-700 pt-8">
      <div>
        <p class="text-gray-400 text-sm">Prepared on</p>
        <p class="font-semibold">\${new Date().toLocaleDateString()}</p>
      </div>
      <div class="text-right">
        <p class="text-gray-400 text-sm">Overall Audit Score</p>
        <p class="text-5xl font-bold text-blue-400">\${audit.finalScore}<span class="text-2xl text-gray-500">/100</span></p>
      </div>
    </div>
  </div>

  <!-- PAGE 2: ANALYSIS & SEO -->
  <div class="h-[297mm] w-full bg-white p-16 page-break relative">
    <div class="absolute top-0 left-0 w-full h-2 hero-gradient"></div>
    
    <h2 class="text-3xl font-bold mb-8 text-gray-800 border-b pb-4">Industry & Market Alignment</h2>
    <p class="text-lg text-gray-600 leading-relaxed mb-12">\${audit.industryAnalysis}</p>

    <h2 class="text-3xl font-bold mb-8 text-gray-800 border-b pb-4">SEO & Discoverability</h2>
    <div class="grid grid-cols-2 gap-8 mb-8">
      \${audit.seoObservations.map(obs => \`
        <div class="bg-gray-50 p-6 border-l-4 border-blue-500 rounded shadow-sm">
          <p class="text-gray-700">\${obs}</p>
        </div>
      \`).join('')}
    </div>
  </div>

  <!-- PAGE 3: UX & AI OPPORTUNITIES -->
  <div class="h-[297mm] w-full bg-white p-16 page-break relative">
    <div class="absolute top-0 left-0 w-full h-2 hero-gradient"></div>

    <h2 class="text-3xl font-bold mb-8 text-gray-800 border-b pb-4">User Experience (UX) Observations</h2>
    <ul class="space-y-4 mb-12">
      \${audit.uxObservations.map(obs => \`
        <li class="flex items-start">
          <svg class="w-6 h-6 text-blue-500 mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <span class="text-lg text-gray-700">\${obs}</span>
        </li>
      \`).join('')}
    </ul>

    <h2 class="text-3xl font-bold mb-8 text-gray-800 border-b pb-4">AI & Automation Opportunities</h2>
    <div class="bg-slate-900 text-white p-8 rounded-lg shadow-xl print-bg">
      <ul class="space-y-6">
        \${audit.aiOpportunities.map(opp => \`
          <li class="border-b border-slate-700 pb-4 last:border-0 last:pb-0">
            <h4 class="font-semibold text-blue-400 mb-2">Strategic Opportunity</h4>
            <p class="text-gray-300">\${opp}</p>
          </li>
        \`).join('')}
      </ul>
    </div>
  </div>

  <!-- PAGE 4: GROWTH & AUTOMATION -->
  <div class="h-[297mm] w-full bg-gray-50 p-16 page-break relative">
    <div class="absolute top-0 left-0 w-full h-2 hero-gradient"></div>
    
    <h2 class="text-3xl font-bold mb-8 text-gray-800 border-b pb-4">Growth & Automation Roadmap</h2>
    
    <div class="mb-10">
      <h3 class="text-xl font-bold text-gray-700 mb-4">Automation Suggestions</h3>
      <div class="grid grid-cols-1 gap-4">
        \${audit.automationSuggestions.map(sug => \`
          <div class="bg-white p-5 border border-gray-200 rounded flex items-center shadow-sm">
            <div class="w-2 h-10 bg-green-500 rounded mr-4"></div>
            <p class="text-gray-700">\${sug}</p>
          </div>
        \`).join('')}
      </div>
    </div>

    <div>
      <h3 class="text-xl font-bold text-gray-700 mb-4">Strategic Recommendations</h3>
      <div class="grid grid-cols-1 gap-4">
        \${audit.growthRecommendations.map(rec => \`
          <div class="bg-white p-5 border border-gray-200 rounded flex items-center shadow-sm">
            <div class="w-2 h-10 bg-purple-500 rounded mr-4"></div>
            <p class="text-gray-700">\${rec}</p>
          </div>
        \`).join('')}
      </div>
    </div>

    <div class="mt-16 text-center text-gray-400 text-sm border-t pt-8">
      CONFIDENTIAL & PROPRIETARY &copy; \${new Date().getFullYear()} Lead Enrichment Platform. All rights reserved.
    </div>
  </div>
</body>
</html>
  \`;
};
