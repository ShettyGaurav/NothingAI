import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Mock doctor suggestions based on symptoms
    const mockDoctors = [
      {
        id: 1,
        name: "Dr. Sarah Johnson",
        specialist: "General Physician",
        experience: "10 years",
        rating: 4.8,
        image: "/doctor1.png"
      },
      {
        id: 2,
        name: "Dr. Michael Chen",
        specialist: "Cardiologist",
        experience: "15 years",
        rating: 4.9,
        image: "/doctor2.png"
      },
      {
        id: 3,
        name: "Dr. Emily Davis",
        specialist: "Neurologist",
        experience: "12 years",
        rating: 4.7,
        image: "/doctor3.png"
      }
    ];

    return NextResponse.json(mockDoctors);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to suggest doctors' }, { status: 500 });
  }
}