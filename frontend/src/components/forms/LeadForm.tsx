import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { leadSchema, type LeadFormData } from '../../schemas/lead.schema';
import { LeadService } from '../../services/lead.service';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useState } from 'react';

export const LeadForm = () => {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema)
  });

  const onSubmit = async (data: LeadFormData) => {
    try {
      setServerError('');
      const response = await LeadService.submitLead(data);
      navigate(`/success?leadId=${response.data.leadId}`);
    } catch (error: any) {
      setServerError(error.response?.data?.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {serverError && (
        <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">
          {serverError}
        </div>
      )}
      
      <Input
        label="Full Name"
        placeholder="Jane Doe"
        {...register('name')}
        error={errors.name?.message}
      />
      
      <Input
        label="Work Email"
        type="email"
        placeholder="jane@company.com"
        {...register('email')}
        error={errors.email?.message}
      />
      
      <Input
        label="Company Website"
        placeholder="https://acme.com"
        {...register('companyUrl')}
        error={errors.companyUrl?.message}
      />

      <Button type="submit" isLoading={isSubmitting} className="w-full mt-4 group">
        {!isSubmitting && <Sparkles className="w-4 h-4 mr-2 text-blue-300" />}
        Generate Free Audit
        {!isSubmitting && <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />}
      </Button>
    </form>
  );
};
