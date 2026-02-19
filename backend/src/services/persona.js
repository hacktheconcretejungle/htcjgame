/**
 * "HTCJ Concierge" Persona Generator
 * Ensures all automated communications adhere to the Cyberpunk/Urban brand voice.
 */
const formatResponse = (text, tone = "HTCJ") => {
  const prefixes = [
    "// SYSTEM MSG:",
    "// UPLINK ESTABLISHED:",
    ">>> INCOMING INTEL:",
    "[SECURE CHANNEL]:",
    "NET_OP:"
  ];

  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  
  return {
    text: `${prefix} ${text}`,
    tone: tone,
    timestamp: new Date().toISOString(),
    signature: "HTCJ_CONCIERGE_BOT_V2"
  };
};

module.exports = { formatResponse };