import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    // Don't require body parsing for this mock endpoint
    let body = {};
    try {
      body = await request.json();
    } catch {
      // If no body, use empty object
    }
    
    // Mock user creation response
    const mockUser = {
      id: 1,
      name: "Test User",
      email: "test@example.com",
      credits: 100,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    return NextResponse.json(mockUser);
  } catch (error) {
    console.error('Users API error:', error);
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
  }
}