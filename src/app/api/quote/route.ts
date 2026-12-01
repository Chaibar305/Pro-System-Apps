import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // Validate essential fields
    if (!data.fullName || !data.email || !data.phone) {
      return NextResponse.json(
        { error: 'Missing required contact fields' },
        { status: 400 }
      );
    }

    // Optional: If an N8N_WEBHOOK_URL is configured in env, forward the lead automatically
    const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;
    if (n8nWebhookUrl) {
      try {
        await fetch(n8nWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...data,
            source: 'pro-system-apps-website',
            submittedAt: new Date().toISOString(),
          }),
        });
      } catch (err) {
        console.error('Failed to trigger n8n webhook:', err);
      }
    }

    // Return success response with reference
    const reference = `PSA-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json({
      success: true,
      reference,
      message: 'Demande de devis reçue avec succès par Pro System Apps.',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Quote submission error:', error);
    return NextResponse.json(
      { error: 'Internal server error while processing quote' },
      { status: 500 }
    );
  }
}
