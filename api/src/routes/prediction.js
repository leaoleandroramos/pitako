const express = require('express');
const router = express.Router();
const predictionController = require('../controllers/predictionController');
const authMiddleware = require('../middlewares/authMiddleware');

// Todas as rotas de palpites exigem autenticação
router.use(authMiddleware);

// POST /predictions - Criar palpite
router.post('/', predictionController.createPrediction);

// GET /predictions - Listar palpites do usuário autenticado
router.get('/', predictionController.getUserPredictions);

// GET /predictions/match/:matchId - Listar palpites de um jogo específico
router.get('/match/:matchId', predictionController.getMatchPredictions);

module.exports = router;
