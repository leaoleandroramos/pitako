const badgeService = require('../services/badgeService');

/**
 * GET /badges
 * Lista todos os badges disponíveis
 */
async function getAllBadges(req, res, next) {
  try {
    const badges = await badgeService.getAllBadges();

    return res.json({
      message: 'Badges obtidos com sucesso',
      badges
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /badges/me
 * Lista os badges conquistados pelo usuário autenticado
 */
async function getMyBadges(req, res, next) {
  try {
    const userId = req.user.id;

    const [userBadges, stats] = await Promise.all([
      badgeService.getUserBadges(userId),
      badgeService.getUserBadgeStats(userId)
    ]);

    return res.json({
      message: 'Badges do usuário obtidos com sucesso',
      badges: userBadges,
      stats
    });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /badges/check
 * Verifica e concede badges para o usuário autenticado
 */
async function checkBadges(req, res, next) {
  try {
    const userId = req.user.id;

    const newBadges = await badgeService.checkAndAwardBadges(userId);

    if (newBadges.length === 0) {
      return res.json({
        message: 'Nenhum novo badge conquistado',
        badges: []
      });
    }

    return res.json({
      message: `${newBadges.length} novo(s) badge(s) conquistado(s)!`,
      badges: newBadges
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /badges/user/:userId
 * Lista os badges de um usuário específico (público)
 */
async function getUserBadges(req, res, next) {
  try {
    const userId = parseInt(req.params.userId);

    if (isNaN(userId)) {
      return res.status(400).json({ error: 'ID de usuário inválido' });
    }

    const [userBadges, stats] = await Promise.all([
      badgeService.getUserBadges(userId),
      badgeService.getUserBadgeStats(userId)
    ]);

    return res.json({
      message: 'Badges do usuário obtidos com sucesso',
      badges: userBadges,
      stats
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAllBadges,
  getMyBadges,
  checkBadges,
  getUserBadges
};
