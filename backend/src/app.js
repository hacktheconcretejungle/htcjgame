require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const routes = require('./routes');
const { apiKeyAuth } = require('./middleware/security');

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Security & Observability
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('combined')); // Audit logging

// 2. Health Check (Public)
app.get('/health', (req, res) => res.json({ 
  status: 'nominal', 
  system: 'HTCJ ClawCore™', 
  version: 'v1.0.2' 
}));

// 3. Proprietary Routes (Protected by API Key)
app.use('/api/clawcore', apiKeyAuth, routes);

app.listen(PORT, () => {
  console.log(`[SYSTEM] HTCJ ClawCore™ online on port ${PORT}`);
  console.log(`[SYSTEM] Secure Uplink ready for OpenClaw Gateway.`);
});