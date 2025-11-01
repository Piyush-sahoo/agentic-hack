import { NextRequest, NextResponse } from 'next/server';

// E.164 phone number validation
function validatePhoneNumber(phone: string): { valid: boolean; phone?: string; error?: string } {
  // Remove all non-digit characters except +
  phone = phone.trim().replace(/[^\d+]/g, '');

  // Check if starts with +
  if (!phone.startsWith('+')) {
    // If it's just digits, add + at the beginning
    if (/^\d+$/.test(phone)) {
      phone = '+' + phone;
    } else {
      return { valid: false, error: 'Phone number must start with + (e.g., +919876543210)' };
    }
  }

  // Check minimum length (country code + number)
  if (phone.length < 10) {
    return { valid: false, error: 'Phone number is too short' };
  }

  // Check maximum length
  if (phone.length > 16) {
    return { valid: false, error: 'Phone number is too long' };
  }

  // Check if all characters after + are digits
  if (!/^\+\d+$/.test(phone)) {
    return { valid: false, error: 'Phone number can only contain digits after +' };
  }

  return { valid: true, phone, error: undefined };
}

export async function POST(request: NextRequest) {
  try {
    const { phoneNumber } = await request.json();

    // Validate phone number
    if (!phoneNumber) {
      return NextResponse.json(
        { success: false, message: 'Phone number is required' },
        { status: 400 }
      );
    }

    const validation = validatePhoneNumber(phoneNumber);
    if (!validation.valid) {
      return NextResponse.json(
        { success: false, message: validation.error },
        { status: 400 }
      );
    }

    console.log(`📞 Initiating callback to ${validation.phone}...`);

    // Call Retell AI API
    const retellResponse = await fetch('https://api.retellai.com/v2/create-phone-call', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RETELL_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from_number: process.env.RETELL_FROM_NUMBER,
        to_number: validation.phone,
        agent_id: process.env.RETELL_AGENT_ID,
      }),
    });

    const retellData = await retellResponse.json();

    if (!retellResponse.ok) {
      console.error('❌ Retell AI API error:', retellData);
      return NextResponse.json(
        {
          success: false,
          message: retellData.message || 'Failed to initiate callback',
          error: retellData,
        },
        { status: retellResponse.status }
      );
    }

    console.log('✅ Callback initiated successfully:', retellData.call_id);

    return NextResponse.json({
      success: true,
      message: 'Callback request received successfully',
      callId: retellData.call_id,
      data: retellData,
    });
  } catch (error: any) {
    console.error('❌ Server error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Internal server error',
        error: error.message,
      },
      { status: 500 }
    );
  }
}

// Health check endpoint
export async function GET() {
  return NextResponse.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    config: {
      fromNumber: process.env.RETELL_FROM_NUMBER || 'not configured',
      agentId: process.env.RETELL_AGENT_ID || 'not configured',
    },
  });
}
