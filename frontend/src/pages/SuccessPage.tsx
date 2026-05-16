import { FadeIn } from '../components/animations/FadeIn';
import { CheckCircle, Clock } from 'lucide-react';
import { Button } from '../components/common/Button';
import { useNavigate } from 'react-router-dom';

export const SuccessPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background bg-grid-pattern p-4">
      <FadeIn className="max-w-md w-full text-center">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-green-500"></div>
          
          <div className="mx-auto w-16 h-16 bg-green-500/10 flex items-center justify-center rounded-full mb-6">
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
          
          <h1 className="text-3xl font-bold text-white mb-4">Request Accepted!</h1>
          
          <p className="text-slate-400 mb-8 leading-relaxed">
            Our AI engines are currently analyzing your website. We are generating a highly detailed, personalized PDF report.
          </p>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-center text-left mb-8">
            <Clock className="w-5 h-5 text-blue-400 mr-3 shrink-0" />
            <p className="text-sm text-slate-300">
              This usually takes <strong>1-2 minutes</strong>. The final report will be sent securely to your inbox.
            </p>
          </div>

          <Button variant="outline" onClick={() => navigate('/')} className="w-full">
            Return Home
          </Button>
        </div>
      </FadeIn>
    </div>
  );
};
