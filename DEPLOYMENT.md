# Hack The Concrete Jungle - Deployment & Architecture

## 1. Hosting (Frontend)
Since this is a client-side React app, you can host it on any static provider.
*   **Vercel / Netlify:** Connect your repo and deploy. Ensure `index.html` is the entry point.
*   **GitHub Pages:** Build the react app and deploy the `dist` folder.

## 2. Telegram Bot Integration
1.  Open Telegram and talk to `@BotFather`.
2.  Create a new bot: `/newbot`.
3.  Get your API Token.
4.  Create a Menu Button:
    *   Send `/mybots` -> Select your bot -> "Bot Settings" -> "Menu Button" -> "Configure Menu Button".
    *   Send the URL of your hosted frontend (e.g., `https://hack-the-jungle.vercel.app`).
    *   Give it a title: "Hack The City".

## 3. Backend Architecture (Recommended for Scale)
The current MVP uses `localStorage`. For production with Leaderboards and Guilds, you need a backend.

**Stack:**
*   **Database:** PostgreSQL (Supabase) for relational data (users, guilds, referrals).
*   **Cache:** Redis for Leaderboards (ZSET) and Energy state.
*   **API:** Node.js (Fastify) or Go (Fiber) for high concurrency.
*   **Auth:** Validate `window.Telegram.WebApp.initData` using HMAC-SHA256 with your Bot Token.

**Endpoints Needed:**
*   `POST /auth`: Validates Telegram initData, returns JWT.
*   `POST /tap`: Syncs taps (batched every 10s to reduce load).
*   `GET /state`: Returns full user state.
*   `POST /mission/complete`: Verifies and rewards missions.
*   `GET /leaderboard`: Returns cached Redis leaderboard.

## 4. 2028 Engagement Roadmap
*   **Q3 2024:** Guilds V1 (Chat integration).
*   **Q4 2024:** "City Control" (Guilds fight for ownership of map sectors).
*   **2025:** Location-based drops (Pokémon GO style).
*   **2026:** Hacker ID (Soulbound Tokens on TON).

## 5. Token Economy ($JUNGLE)
*   **Liquidity:** Create liquidity pools on TON DEXs (Ston.fi).
*   **Sinks:**
    *   **Guild Creation:** Costs $JUNGLE.
    *   **Energy Overdrive:** Burn $JUNGLE for 2x tap rate.
    *   **Skins:** Cosmetic upgrades.
*   **Rewards:**
    *   TGE Airdrop based on Points.
    *   Ongoing emissions via Guild Wars.
