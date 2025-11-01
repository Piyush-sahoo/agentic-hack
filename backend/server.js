const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Environment variable validation
const requiredEnvVars = ['RETELL_API_KEY', 'RETELL_AGENT_ID', 'RETELL_FROM_NUMBER'];
const missingEnvVars = requiredEnvVars.filter(varName => !process.env[varName]);

if (missingEnvVars.length > 0) {
    console.error('❌ Missing required environment variables:', missingEnvVars.join(', '));
    console.error('Please create a .env file with the required variables. See .env.example for reference.');
    process.exit(1);
}

// Request callback endpoint
app.post('/api/request-callback', async (req, res) => {
    try {
        const { phoneNumber } = req.body;

        // Validate phone number
        if (!phoneNumber) {
            return res.status(400).json({
                success: false,
                message: 'Phone number is required'
            });
        }

        // Validate E.164 format
        const e164Regex = /^\+[1-9]\d{1,14}$/;
        if (!e164Regex.test(phoneNumber)) {
            return res.status(400).json({
                success: false,
                message: 'Phone number must be in E.164 format (e.g., +919876543210)'
            });
        }

        console.log(`📞 Initiating callback to ${phoneNumber}...`);

        // Call Retell AI API
        const retellResponse = await fetch('https://api.retellai.com/v2/create-phone-call', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${process.env.RETELL_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                from_number: process.env.RETELL_FROM_NUMBER,
                to_number: phoneNumber,
                agent_id: process.env.RETELL_AGENT_ID
            })
        });

        const retellData = await retellResponse.json();

        if (!retellResponse.ok) {
            console.error('❌ Retell AI API error:', retellData);
            return res.status(retellResponse.status).json({
                success: false,
                message: retellData.message || 'Failed to initiate callback',
                error: retellData
            });
        }

        console.log('✅ Callback initiated successfully:', retellData.call_id);

        return res.status(200).json({
            success: true,
            message: 'Callback request received successfully',
            callId: retellData.call_id,
            data: retellData
        });

    } catch (error) {
        console.error('❌ Server error:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        config: {
            fromNumber: process.env.RETELL_FROM_NUMBER,
            agentId: process.env.RETELL_AGENT_ID
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log('🚀 Server started successfully');
    console.log(`📍 Server running on http://localhost:${PORT}`);
    console.log(`📞 Callback endpoint: http://localhost:${PORT}/api/request-callback`);
    console.log(`🏥 Health check: http://localhost:${PORT}/api/health`);
    console.log('\n📋 Configuration:');
    console.log(`   From Number: ${process.env.RETELL_FROM_NUMBER}`);
    console.log(`   Agent ID: ${process.env.RETELL_AGENT_ID}`);
    console.log('\n✨ Ready to handle callback requests!\n');
});
