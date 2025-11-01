# Voice Assistant Frontend - Next.js

A modern Next.js frontend application demonstrating:
- **Retell AI** callback functionality (user enters phone number, receives AI call)
- **Vapi** voice widget integration (browser-based voice assistant)

## Features

- Modern, responsive UI with modal-based callback request
- Phone number validation (E.164 format)
- Real-time feedback with loading states and success messages
- Vapi voice widget for in-browser conversations
- Built-in Next.js API routes for Retell AI integration
- TypeScript for type safety
- Runs on port 3005

## Project Structure

```
example-frontend/
├── app/
│   ├── page.tsx                      # Main page component
│   ├── layout.tsx                    # Root layout
│   ├── globals.css                   # Global styles
│   └── api/
│       └── request-callback/
│           └── route.ts              # POST /api/request-callback endpoint
├── components/
│   ├── CallbackModal.tsx             # Callback modal component
│   └── VapiWidget.tsx                # Vapi widget wrapper
├── .env.local                        # Environment variables (Retell credentials)
├── next.config.js                    # Next.js configuration
├── tsconfig.json                     # TypeScript configuration
├── package.json                      # Dependencies and scripts
└── README.md                         # This file
```

## Prerequisites

- Node.js >= 18.0.0
- Retell AI account with:
  - API key
  - Configured agent
  - Phone number (from SIP trunk)
- Vapi account with widget credentials (already embedded in code)

## Installation

### 1. Install Dependencies

```bash
cd example-frontend
npm install
```

### 2. Environment Variables

The `.env.local` file is already created with your Retell AI credentials:

```bash
RETELL_API_KEY=key_c307c68839cf3854ee34f5222b42
RETELL_AGENT_ID=agent_35f36bd462761d36e1a04512cd
RETELL_FROM_NUMBER=+918071387149
```

**Where to find these values:**
- **RETELL_API_KEY**: [Retell Dashboard → API Keys](https://app.retellai.com/dashboard/api-keys)
- **RETELL_AGENT_ID**: [Retell Dashboard → Agents](https://app.retellai.com/dashboard/agents)
- **RETELL_FROM_NUMBER**: Your configured phone number from SIP trunk setup

## Running the Application

### Development Mode (Port 3005)

```bash
npm run dev
```

The application will start on **http://localhost:3005**

You should see:
```
▲ Next.js 14.0.4
- Local:        http://localhost:3005
- Ready in 2.3s
```

### Production Build

```bash
npm run build
npm start
```

## Usage

### Method 1: Request Callback (Retell AI)

1. Open http://localhost:3005
2. Click **"Request a callback instead"** button
3. Enter phone number in E.164 format (e.g., `+919876543210`)
4. Click **"Request Callback"**
5. You'll receive a call from the AI agent within moments

### Method 2: Talk in Browser (Vapi)

1. Look for the **Vapi widget button** in the bottom-right corner
2. Click the button to open the voice interface
3. Allow microphone access when prompted
4. Start speaking with the AI assistant
5. Click to end the conversation when done

## API Endpoints

### POST /api/request-callback

Initiates an outbound call via Retell AI.

**Request:**
```json
{
  "phoneNumber": "+919876543210"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Callback request received successfully",
  "callId": "call_abc123xyz789"
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Phone number must be in E.164 format"
}
```

### GET /api/request-callback

Health check endpoint to verify server status.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-01-15T10:30:00.000Z",
  "config": {
    "fromNumber": "+918071387149",
    "agentId": "agent_35f36bd462761d36e1a04512cd"
  }
}
```

## Phone Number Format

All phone numbers must be in **E.164 format**:

✅ Correct:
- `+919876543210` (India)
- `+14155552671` (USA)
- `+442071234567` (UK)

❌ Incorrect:
- `9876543210` (missing country code)
- `+91 98765 43210` (contains spaces)
- `(415) 555-2671` (contains formatting)

The frontend automatically:
- Adds `+` if missing (for digit-only input)
- Validates minimum/maximum length
- Removes spaces and special characters

## Troubleshooting

### "Module not found" errors

**Solution:** Run `npm install` to install all dependencies

### Callback request fails

**Error:** `Failed to initiate callback`

**Possible causes:**
1. Invalid Retell API key → Check `.env.local` file
2. Agent not found → Verify `RETELL_AGENT_ID` in Retell dashboard
3. Phone number not configured → Verify `RETELL_FROM_NUMBER` is active in your SIP trunk
4. Invalid "to" number → Ensure phone number is in E.164 format

**Debug:** Check terminal console for detailed error messages from the API route

### Vapi widget not loading

**Symptoms:** Widget button doesn't appear in bottom-right corner

**Solutions:**
1. Check browser console for errors (F12 → Console tab)
2. Verify internet connection (widget loads from CDN)
3. Check if `public-key` and `assistant-id` are correct in [components/VapiWidget.tsx](components/VapiWidget.tsx)
4. Try clearing browser cache and hard refresh (Ctrl+Shift+R)

### Vapi widget stuck on "Connecting..."

**Possible causes:**
1. Invalid Vapi credentials → Verify in [Vapi Dashboard](https://dashboard.vapi.ai)
2. Assistant not properly configured → Check assistant settings in Vapi dashboard
3. Assistant is paused/inactive → Ensure assistant is active
4. Browser blocking microphone → Check browser permissions

**Debug:** Open browser console (F12) and look for Vapi-related messages

### Port 3005 already in use

**Error:** `Port 3005 is already in use`

**Solutions:**
1. Stop other applications using port 3005
2. Change port in [package.json](package.json):
   ```json
   "dev": "next dev -p 3006",
   "start": "next start -p 3006"
   ```

## Customization

### Change Agent Instructions

Edit the Retell AI agent in the [Retell Dashboard](https://app.retellai.com/dashboard/agents) to modify conversation behavior.

### Change UI Colors

Edit [app/globals.css](app/globals.css) variables (lines 8-20):

```css
:root {
    --primary-color: #5B8DEF;      /* Main brand color */
    --vapi-accent: #14B8A6;        /* Vapi widget accent */
    --success-color: #10B981;      /* Success messages */
    --error-color: #EF4444;        /* Error messages */
}
```

### Change Vapi Widget Settings

Edit [components/VapiWidget.tsx](components/VapiWidget.tsx) to customize:
- Theme (dark/light)
- Colors
- Button text
- Consent message

### Change Port

Edit [package.json](package.json) scripts:

```json
"dev": "next dev -p YOUR_PORT",
"start": "next start -p YOUR_PORT"
```

## Technology Stack

**Frontend:**
- Next.js 14 (App Router)
- React 18
- TypeScript
- CSS3 with animations

**Backend:**
- Next.js API Routes
- Built-in CORS support

**APIs:**
- Retell AI (outbound calling)
- Vapi (voice widget)

## Development Scripts

```bash
# Start development server on port 3005
npm run dev

# Build for production
npm run build

# Start production server on port 3005
npm start

# Run linter
npm run lint
```

## Security Notes

- ✅ `.env.local` file is gitignored (credentials not committed)
- ✅ API keys only used server-side (Next.js API routes)
- ✅ Frontend only sends phone numbers, never API credentials
- ✅ Input validation on both client and server
- ⚠️ For production: Add rate limiting to prevent abuse
- ⚠️ For production: Add authentication if needed

## Support

For issues specific to:
- **Retell AI**: [Retell Documentation](https://docs.retellai.com)
- **Vapi**: [Vapi Documentation](https://docs.vapi.ai)
- **Next.js**: [Next.js Documentation](https://nextjs.org/docs)
- **This example**: Check browser console and terminal logs for error messages

## Migration from Previous Version

This Next.js version replaces the previous HTML/Express setup:

**Old Structure (Removed):**
- ❌ `index.html` → Now `app/page.tsx`
- ❌ `script.js` → Now React components
- ❌ `styles.css` → Now `app/globals.css`
- ❌ `backend/server.js` → Now `app/api/request-callback/route.ts`

**Benefits:**
- ✅ Single command to run (`npm run dev`)
- ✅ Built-in API routes (no separate server)
- ✅ TypeScript type safety
- ✅ Better developer experience with hot reload
- ✅ Production-ready with optimized builds
