import { api } from './api';
import type { LeadFormData } from '../schemas/lead.schema';

export const LeadService = {
  submitLead: async (data: LeadFormData) => {
    const response = await api.post('/', data);
    return response.data;
  },
  getLeadStatus: async (leadId: string) => {
    const response = await api.get(`/${leadId}`);
    return response.data;
  }
};
