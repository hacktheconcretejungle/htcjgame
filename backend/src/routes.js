const express = require('express');
const router = express.Router();
const intelService = require('./services/intelligence');
const { formatResponse } = require('./services/persona');

// A) POST /api/clawcore/intel
// Used by the Mini App to get contextual advice
router.post('/intel', (req, res) => {
  try {
    const analysis = intelService.analyzeUserState(req.body);
    res.json(analysis);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Intel Processing Failed' });
  }
});

// B) POST /api/clawcore/webhook
// Receives webhooks from OpenClaw Gateway (User typed a command in Telegram)
router.post('/webhook', (req, res) => {
  const { message, user, chat_type } = req.body;
  
  // Logic: "HTCJ Concierge"
  const responseText = intelService.processBotCommand(message || '');
  
  // In a real scenario, this would queue a message back to OpenClaw's sending API
  // For this architecture demo, we return the calculated response
  res.json({
    target: user?.id,
    response: formatResponse(responseText)
  });
});

// C) POST /api/clawcore/announce
// Dispatches system-wide or targeted announcements
router.post('/announce', (req, res) => {
  const { channel, target, message } = req.body;
  // Audit Log
  console.log(`[AUDIT] Announcement dispatched to ${channel}/${target}: "${message}"`);
  res.json({ ok: true, timestamp: Date.now() });
});

// D) POST /api/clawcore/ops-summary
// KPI Dashboard data
router.post('/ops-summary', (req, res) => {
  res.json({
    kpis: {
      active_nodes: 1420,
      total_jungle_mined: 500000,
      system_load: "12%"
    },
    anomalies: [],
    recommendations: ["Increase server capacity for London Surge event."]
  });
});

// E) POST /api/clawcore/moderation
// Auto-mod logic
router.post('/moderation', (req, res) => {
  const { reportText } = req.body;
  // Mock ML classification
  const isSpam = reportText && (reportText.includes("buy crypto") || reportText.includes("100x"));
  
  res.json({
    classification: isSpam ? "SPAM" : "HAM",
    recommendedAction: isSpam ? "BAN" : "IGNORE"
  });
});

module.exports = router;