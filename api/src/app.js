const express = require('express');
const cors = require('cors');

const errorHandler = require('./middlewares/errorHandler');
const notFound = require('./middlewares/notFound');

const app = express();

// ── Middlewares globais ──────────────────────────────────────────────────────
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  })
);

app.use(express.json());

// ── Health check ─────────────────────────────────────────────────────────────
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Pitako API is running' });
});

// ── Rotas ─────────────────────────────────────────────────────────────────────
app.use('/auth', require('./routes/auth'));
app.use('/matches', require('./routes/match'));
app.use('/predictions', require('./routes/prediction'));
app.use('/scores', require('./routes/score'));
app.use('/ranking', require('./routes/ranking'));
app.use('/badges', require('./routes/badge'));

// ── Tratamento de erros ───────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

module.exports = app;
