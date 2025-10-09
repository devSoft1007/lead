import { Lead, CreateLeadData, UpdateLeadData } from '../types/leads';

export async function fetchLeads(): Promise<Lead[]> {
  const response = await fetch('/api/leads');
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error || 'Failed to fetch leads');
  }
  
  return data.leads;
}

export async function createLead(leadData: CreateLeadData): Promise<Lead> {
  const response = await fetch('/api/leads', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(leadData),
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error || 'Failed to create lead');
  }
  
  return data.lead;
}

export async function updateLead(leadData: UpdateLeadData): Promise<Lead> {
  const response = await fetch(`/api/leads/${leadData.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(leadData),
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error || 'Failed to update lead');
  }
  
  return data.lead;
}

export async function deleteLead(id: string): Promise<void> {
  const response = await fetch(`/api/leads/${id}`, {
    method: 'DELETE',
  });
  
  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.error || 'Failed to delete lead');
  }
}