const rankingService = require('../services/rankingService');

/**
 * Obtém o ranking geral
 * GET /ranking
 */
async function getRanking(req, res, next) {
  try {
    const ranking = await rankingService.getRanking();
    return res.status(200).json(ranking);
  } catch (error) {
    return next(error);
  }
}

/**
 * Obtém a posição do usuário autenticado no ranking
 * GET /ranking/me
 */
async function getMyPosition(req, res, next) {
  try {
    const userId = req.user.id;
    const position = await rankingService.getUserRankingPosition(userId);

    if (!position) {
      return res.status(404).json({
        error: {
          message: 'Usuário não encontrado no ranking',
        },
      });
    }

    return res.status(200).json(position);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getRanking,
  getMyPosition,
};
