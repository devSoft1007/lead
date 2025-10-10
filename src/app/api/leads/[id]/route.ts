import { NextRequest, NextResponse } from 'next/server';
import { Lead } from '@/types/leads';

// In-memory storage for demo purposes
// Note: This will reset when the server restarts
const demoLeads: Lead[] = [];

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const body = await request.json();
    const { name, email, phone, company, status, notes } = body;
    const { id: leadId } = await params;

    // Validate required fields
    if (!name || !email) {
      return NextResponse.json({ error: 'Name and email are required' }, { status: 400 });
    }

    // Find and update the lead
    const leadIndex = demoLeads.findIndex(lead => lead.id === leadId);
    
    if (leadIndex === -1) {
      return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
    }

    // Update the lead
    const updatedLead: Lead = {
      ...demoLeads[leadIndex],
      name,
      email,
      phone: phone || null,
      company: company || null,
      status,
      notes: notes || null,
      updated_at: new Date().toISOString(),
    };

    demoLeads[leadIndex] = updatedLead;

    return NextResponse.json({ lead: updatedLead });
  } catch {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id: leadId } = await params;

    // Find the lead
    const leadIndex = demoLeads.findIndex(lead => lead.id === leadId);
    
    if (leadIndex === -1) {
      return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
    }

    // Remove the lead
    demoLeads.splice(leadIndex, 1);

    return NextResponse.json({ message: 'Lead deleted successfully' });
  } catch {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}