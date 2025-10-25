import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');
    
    // If requesting specific session
    if (sessionId && sessionId !== 'all') {
      const mockSession = {
        id: 1,
        sessionId: sessionId,
        notes: "Patient experiencing headache and fever",
        selectedDoctor: {
          name: "Dr. Smith",
          specialist: "General Physician",
          image: "/doctor1.png",
          agentPrompt: "You are a helpful medical assistant specializing in general medicine."
        },
        createdOn: new Date().toISOString(),
        status: "active"
      };
      return NextResponse.json(mockSession);
    }
    
    // Mock session list for 'all' or no sessionId
    const mockSessions = [
      {
        id: 1,
        sessionId: "session_123",
        notes: "Patient experiencing headache and fever symptoms",
        selectedDoctor: {
          name: "Dr. Smith",
          specialist: "General Physician"
        },
        createdOn: new Date().toISOString(),
        status: "completed",
        report: {
          agent: "General Physician AI",
          user: "Anonymous",
          timestamp: new Date().toISOString(),
          chiefComplaint: "Patient discussed headache and fever symptoms",
          summary: "Patient consulted with General Physician regarding headache and fever. AI provided appropriate medical guidance.",
          symptoms: ["headache", "fever"],
          duration: "2-3 days",
          severity: "moderate",
          medicationsMentioned: [],
          recommendations: [
            "Monitor symptoms closely",
            "Stay hydrated and get adequate rest",
            "Consider consulting with a healthcare provider if symptoms persist"
          ]
        }
      },
      {
        id: 2,
        sessionId: "session_124",
        notes: "Patient experiencing chest pain",
        selectedDoctor: {
          name: "Dr. Johnson",
          specialist: "Cardiologist"
        },
        createdOn: new Date().toISOString(),
        status: "completed",
        report: {
          agent: "Cardiologist AI",
          user: "Anonymous",
          timestamp: new Date().toISOString(),
          chiefComplaint: "Patient discussed chest pain symptoms",
          summary: "Patient consulted with Cardiologist regarding chest pain. AI provided appropriate medical guidance.",
          symptoms: ["chest pain"],
          duration: "1 day",
          severity: "mild",
          medicationsMentioned: [],
          recommendations: [
            "Monitor symptoms closely",
            "Avoid strenuous activities",
            "Seek immediate medical attention if pain worsens"
          ]
        }
      }
    ];

    return NextResponse.json(mockSessions);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch sessions' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Mock session creation response
    const newSession = {
      id: Date.now(),
      sessionId: `session_${Date.now()}`,
      session_id: `session_${Date.now()}`,
      selectedDoctor: body.selectedDoctor || {
        name: "Dr. Smith",
        specialist: "General Physician"
      },
      symptoms: body.symptoms || [],
      notes: body.notes || "",
      createdOn: new Date().toISOString(),
      status: "active"
    };

    return NextResponse.json(newSession);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create session' }, { status: 500 });
  }
}