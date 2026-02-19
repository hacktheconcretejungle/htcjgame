/**
 * HTCJ Security Middleware
 * Enforces Zero Trust architecture between Gateway and Core.
 */
const apiKeyAuth = (req, res, next) => {
  const apiKey = req.headers['x-htcj-api-key'];
  
  // Hardened check
  if (!apiKey || apiKey !== process.env.CLAWCORE_API_KEY) {
    console.warn(`[SECURITY] Unauthorized access attempt from IP: ${req.ip}`);
    return res.status(403).json({ 
      error: 'Access Denied', 
      message: 'Invalid Authentication Protocol. Incident logged.' 
    });
  }
  
  next();
};

module.exports = { apiKeyAuth };