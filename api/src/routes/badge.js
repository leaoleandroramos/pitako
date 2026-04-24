const express = require('express');
const router = express.Router();
const badgeController = require('../controllers/badgeController');
const authMiddleware = require('../middlewares/authMiddleware');

// Rotas públicas
router.get('/', badgeController.getAllBadges);
router.get('/user/:userId', badgeController.getUserBadges);

// Rotas protegidas
router.get('/me', authMiddleware, badgeController.getMyBadges);
router.post('/check', authMiddleware, badgeController.checkBadges);

module.exports = router;
