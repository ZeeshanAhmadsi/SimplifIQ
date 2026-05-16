import { FadeIn } from '../components/animations/FadeIn';
import { LeadForm } from '../components/forms/LeadForm';
import { Shield, Zap, Search } from 'lucide-react';

export const LandingPage = () => {
  return (
    <div className="min-h-screen relative overflow-hidden bg-grid-pattern">
      <div className="absolute top-[-20%] left-[50%] w-[800px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -translate-x-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-4 pt-32 pb-24 relative z-10 flex flex-col lg:flex-row items-center gap-16">
        
        <div className="flex-1 text-center lg:text-left">
          <FadeIn>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
              <Zap className="w-4 h-4 mr-2" /> Powered by Gemini 1.5 Pro
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
              Instantly Uncover Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Technical Blindspots.</span>
            </h1>
            <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto lg:mx-0">
              Enter your website URL to receive a deeply personalized, consultant-grade PDF audit revealing SEO gaps, UX flaws, and critical AI automation opportunities.
            </p>
          </FadeIn>

          <FadeIn delay={0.2} className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left hidden lg:grid">
            <div className="border border-slate-800 bg-slate-900/50 p-4 rounded-xl">
              <Search className="w-6 h-6 text-blue-400 mb-3" />
              <h3 className="font-semibold text-slate-200">Deep Scraping</h3>
              <p className="text-sm text-slate-500 mt-1">Extracts metadata & content instantly.</p>
            </div>
            <div className="border border-slate-800 bg-slate-900/50 p-4 rounded-xl">
              <Zap className="w-6 h-6 text-blue-400 mb-3" />
              <h3 className="font-semibold text-slate-200">AI Analysis</h3>
              <p className="text-sm text-slate-500 mt-1">Identifies strategic growth vectors.</p>
            </div>
            <div className="border border-slate-800 bg-slate-900/50 p-4 rounded-xl">
              <Shield className="w-6 h-6 text-blue-400 mb-3" />
              <h3 className="font-semibold text-slate-200">PDF Delivery</h3>
              <p className="text-sm text-slate-500 mt-1">Professionally branded & emailed.</p>
            </div>
          </FadeIn>
        </div>

        <div className="w-full max-w-md">
          <FadeIn delay={0.3}>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-cyan-400"></div>
              <h2 className="text-2xl font-semibold text-white mb-2">Request Your Audit</h2>
              <p className="text-slate-400 text-sm mb-6">Takes less than 60 seconds.</p>
              
              <LeadForm />
            </div>
          </FadeIn>
        </div>
        
      </div>
    </div>
  );
};
