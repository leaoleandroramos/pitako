const express = require('express');
const router = express.Router();
const scoreController = require('../controllers/scoreController');
const authMiddleware = require('../middlewares/authMiddleware');

// Rotas que exigem autenticação
router.use(authMiddleware);

// GET /scores/me - Meu total de pontos
router.get('/me', scoreController.getMyTotalScore);

// GET /scores/me/details - Detalhes dos meus scores
router.get('/me/details', scoreController.getMyScores);

// GET /scores/user/:userId - Total de pontos de um usuário
router.get('/user/:userId', scoreController.getUserScore);

// POST /scores/calculate/:matchId - Calcular pontuação de um jogo
router.post('/calculate/:matchId', scoreController.calculateMatchScores);

module.exports = router;
