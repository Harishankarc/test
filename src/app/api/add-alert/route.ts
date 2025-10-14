import { getFirebaseAdmin } from '@/lib/firebase-admin';
import { FieldValue } from 'firebase-admin/firestore';
import { NextRequest, NextResponse } from 'next/server';

// This is a simplified validation. In a production environment, you'd want
// more robust validation, perhaps with Zod, and a more secure authentication
// method than a simple API key (e.g., OAuth2, JWT).
const isValidRequest = (req: NextRequest, body: any) => {
    const apiKey = req.headers.get('x-api-key');
    if (apiKey !== process.env.ALERTS_API_KEY) {
        return { valid: false, message: 'Unauthorized: Invalid API Key' };
    }
    if (!body || typeof body !== 'object') {
        return { valid: false, message: 'Invalid request: Body must be a JSON object.' };
    }
    if (!body.location || typeof body.location.lat !== 'number' || typeof body.location.lng !== 'number') {
        return { valid: false, message: 'Invalid request: Missing or invalid location.' };
    }
    if (!body.title || typeof body.title !== 'string') {
        return { valid: false, message: 'Invalid request: Missing or invalid title.' };
    }
    if (!body.type || typeof body.type !== 'string' || !['Leakage', 'Water Quality', 'Pump Fault'].includes(body.type)) {
        return { valid: false, message: 'Invalid request: Missing or invalid type.' };
    }
    if (!body.priority || typeof body.priority !== 'string' || !['High', 'Medium', 'Low'].includes(body.priority)) {
        return { valid: false, message: 'Invalid request: Missing or invalid priority.' };
    }
    
    return { valid: true, message: '' };
};


export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const { valid, message } = isValidRequest(req, body);
        if (!valid) {
            return NextResponse.json({ error: message }, { status: 400 });
        }

        const { db } = getFirebaseAdmin();
        
        const alertData = {
            title: body.title,
            type: body.type,
            priority: body.priority,
            location: {
                latitude: body.location.lat,
                longitude: body.location.lng
            },
            details: body.details || {},
            timestamp: FieldValue.serverTimestamp(),
        };

        const docRef = await db.collection('alerts').add(alertData);

        return NextResponse.json({ success: true, message: `Alert added successfully with ID: ${docRef.id}` }, { status: 201 });

    } catch (error) {
        console.error("Error adding alert:", error);
        let errorMessage = 'Internal Server Error';
        if (error instanceof Error) {
            errorMessage = error.message;
        }
        return NextResponse.json({ error: errorMessage }, { status: 500 });
    }
}
