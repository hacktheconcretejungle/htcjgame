const { formatResponse } = require('./persona');

/**
 * THE BRAIN: Contextual Intelligence Engine
 * Analyzes player state to recommend "Next Best Actions" (NBA).
 */
const analyzeUserState = (data) => {
  const { level, streak, energy, points, city, missions } = data;
  const actions = [];
  let urgentMessage = "";

  // 1. Streak Intelligence
  if (streak === 0) {
    urgentMessage = "CRITICAL: Your streak is dormant. Re-engage immediately to prevent social decay.";
    actions.push({ type: 'ACTION', label: 'Repair Streak', payload: '/streak-restore', priority: 'HIGH' });
  } else if (streak > 3) {
    urgentMessage = `Streak active (${streak} days). Momentum is optimal. Keep pushing.`;
  }

  // 2. Resource Intelligence
  if (energy < 20) {
    actions.push({ type: 'BOOST', label: 'Refill Energy (1 TON)', payload: 'buy_refill', priority: 'MEDIUM' });
  }

  // 3. Level Progression Intelligence
  if (level < 2) {
    actions.push({ type: 'MISSION', label: 'Execute: First Hack', payload: 'mission_001', priority: 'HIGH' });
  }

  // 4. Geo-Fenced Intelligence
  if (city) {
    actions.push({ type: 'EVENT', label: `Scan ${city} Nodes`, payload: `geo_scan_${city}`, priority: 'LOW' });
  }

  const replyText = urgentMessage || "Grid status nominal. Standing by for directives.";
  
  return {
    reply: formatResponse(replyText),
    actions: actions.sort((a, b) => (a.priority === 'HIGH' ? -1 : 1)),
    meta: {
      userLevel: level,
      processingTime: '12ms'
    }
  };
};

/**
 * BOT COMMAND PROCESSOR
 * Handles raw text from Telegram via the Gateway.
 */
const processBotCommand = (message) => {
  const cmd = message.toLowerCase().trim().split(' ')[0];

  switch(cmd) {
    case '/start':
      return "Welcome to the Concrete Jungle. Access the Mainframe to begin earning $JUNGLE. Type /help for directives.";
    case '/streak':
      return "Streak status accessed. 24h of inactivity results in a hard reset. Stay connected to the grid.";
    case '/surge':
      return "City Surge Schedule: Dubai (Now), London (in 2h), NYC (Offline). Get to a surge zone for 2x AP.";
    case '/missions':
      return "Top Priority: 1. Invite 3 Builders. 2. Join the Discord Node. 3. Submit your first commit.";
    case '/help':
      return "Support Uplink: discord.gg/htcj | Wiki: hacktheconcretejungle.com/docs";
    default:
      return "Command not recognized. Syntax error. Try /help.";
  }
};

module.exports = { analyzeUserState, processBotCommand };