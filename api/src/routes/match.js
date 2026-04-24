const { Router } = require('express');
const matchController = require('../controllers/matchController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = Router();

router.get('/', matchController.listMatches);
router.put('/:matchId/result', authMiddleware, matchController.updateMatchResult);

module.exports = router;
