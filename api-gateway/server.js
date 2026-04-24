require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

const PORT = process.env.PORT || 3003;

// ── URLs dos serviços ─────────────────────────────────────────────────────────
// /auth/* → microserviço api-users (porta 3002)
// /* restante → monolito api (porta 3001)
const USERS_SERVICE_URL = process.env.USERS_SERVICE_URL || 'http://localhost:3002';
const MONOLITH_SERVICE_URL = process.env.MONOLITH_SERVICE_URL || 'http://localhost:3001';

// ── CORS ──────────────────────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));

// ── Health check do gateway ───────────────────────────────────────────────────
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'api-gateway',
    routes: {
      '/auth/*': USERS_SERVICE_URL,
      '/*': MONOLITH_SERVICE_URL,
    },
  });
});

// ── Proxy: /auth/* → api-users ───────────────────────────────────────────────
app.use('/auth', createProxyMiddleware({
  target: USERS_SERVICE_URL,
  changeOrigin: true,
  on: {
    error: (err, req, res) => {
      console.error(`[Gateway] Erro ao conectar com api-users: ${err.message}`);
      res.status(502).json({ error: { message: 'Serviço de usuários indisponível', status: 502 } });
    },
  },
}));

// ── Proxy: /* → monolito ─────────────────────────────────────────────────────
app.use('/', createProxyMiddleware({
  target: MONOLITH_SERVICE_URL,
  changeOrigin: true,
  on: {
    error: (err, req, res) => {
      console.error(`[Gateway] Erro ao conectar com monolito: ${err.message}`);
      res.status(502).json({ error: { message: 'Serviço principal indisponível', status: 502 } });
    },
  },
}));

app.listen(PORT, () => {
  console.log(`[api-gateway] Rodando na porta ${PORT}`);
  console.log(`  /auth/* → ${USERS_SERVICE_URL}`);
  console.log(`  /*      → ${MONOLITH_SERVICE_URL}`);
});
