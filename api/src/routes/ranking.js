const express = require('express');
const router = express.Router();
const rankingController = require('../controllers/rankingController');
const authMiddleware = require('../middlewares/authMiddleware');

// GET /ranking - Ranking geral (público ou autenticado)
router.get('/', rankingController.getRanking);

// GET /ranking/me - Minha posição (requer autenticação)
router.get('/me', authMiddleware, rankingController.getMyPosition);

module.exports = router;
