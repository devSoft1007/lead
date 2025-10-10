import { NextRequest, NextResponse } from 'next/server';
import { Lead } from '@/types/leads';

// Helper function to get leads from sessionStorage (client-side only)
// For demo purposes, we'll store leads in memory on the server
let demoLeads: Lead[] = [];

export async function GET() {
  try {
    // Return demo leads
    return NextResponse.json({ leads: demoLeads });
  } catch {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, company, status, notes } = body;

    // Validate required fields
    if (!name || !email) {
      return NextResponse.json({ error: 'Name and email are required' }, { status: 400 });
    }

    // Create new lead with demo data
    const newLead: Lead = {
      id: `lead-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name,
      email,
      phone: phone || null,
      company: company || null,
      status: status || 'new',
      notes: notes || null,
      user_id: 'demo-user',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // Add to demo leads array
    demoLeads.push(newLead);

    return NextResponse.json({ lead: newLead });
  } catch {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}