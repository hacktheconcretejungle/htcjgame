# HTCJ ClawCore™

**Status: PROPRIETARY** | **Access: CTO / DevOps Only**

ClawCore™ is the intelligence layer for **Hack The Concrete Jungle**. It powers the in-game assistant ("Jungle Intel") and the Telegram Bot ("HTCJ Concierge").

It connects to Telegram via **OpenClaw Gateway**, a hardened, dumb-pipe connector.

## 🚀 Quick Start

### 1. Requirements
- Docker & Docker Compose
- Node.js 18+ (for local dev)
- A Telegram Bot Token (from @BotFather)

### 2. Setup

1. **Clone & Config:**
   ```bash
   cp .env.example .env
   # Edit .env with your TELEGRAM_BOT_TOKEN and generate a secure CLAWCORE_API_KEY
   ```

2. **Run with Docker (Recommended):**
   ```bash
   docker-compose up --build
   ```
   This spins up:
   - `htcj-clawcore`: The API at `http://localhost:3000`
   - `openclaw-gateway`: The bridge to Telegram

### 3. Testing

**Test Intelligence API (Mini-App Simulation):**
```bash
curl -X POST http://localhost:3000/api/clawcore/intel \
  -H "Content-Type: application/json" \
  -H "x-htcj-api-key: dev_key_12345" \
  -d '{
    "level": 1,
    "streak": 0,
    "energy": 10,
    "points": 500,
    "city": "London"
  }'
```

**Response:**
```json
{
  "reply": {
    "text": "// SYSTEM MSG: CRITICAL: Your streak is dormant...",
    "tone": "HTCJ"
  },
  "actions": [
    { "type": "ACTION", "label": "Repair Streak", "payload": "/streak-restore" },
    { "type": "BOOST", "label": "Refill Energy", "payload": "buy_refill" }
  ]
}
```

## 🛡️ Security Architecture

1. **Gateway Isolation:**
   - The Telegram Bot token is ONLY available to the `openclaw-gateway` container.
   - `clawcore` logic has no direct internet access except for responding to the gateway.

2. **Mention Gating:**
   - In groups, the bot ignores all messages unless explicitly mentioned (`@HTCJConciergeBot`).
   - Configured in `config/openclaw.yaml`.

3. **No Arbitrary Plugins:**
   - The plugin registry is empty. No dynamic code execution is allowed.

## 🔗 Mini-App Integration

The Frontend Mini-App should call the `/intel` endpoint to get contextual help.

**Example `fetch` call in Frontend:**
```javascript
const response = await fetch('https://api.hacktheconcretejungle.com/api/clawcore/intel', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-htcj-api-key': 'YOUR_PUBLIC_KEY' // Note: In prod, proxy this through Next.js API routes to hide the real key
  },
  body: JSON.stringify(userState)
});
```