const scoreService = require('../services/scoreService');

/**
 * Atualiza resultado de um jogo e calcula pontuação
 * POST /matches/:matchId/result
 */
async function updateMatchResult(req, res, next) {
  try {
    const { matchId } = req.params;
    const { scoreA, scoreB } = req.body;

    // Validações
    if (scoreA === undefined || scoreB === undefined) {
      return res.status(400).json({
        error: {
          message: 'scoreA e scoreB são obrigatórios',
        },
      });
    }

    if (!Number.isInteger(scoreA) || !Number.isInteger(scoreB)) {
      return res.status(400).json({
        error: {
          message: 'Os placares devem ser números inteiros',
        },
      });
    }

    if (scoreA < 0 || scoreB < 0) {
      return res.status(400).json({
        error: {
          message: 'Os placares devem ser números positivos',
        },
      });
    }

    const result = await scoreService.updateMatchResult(
      parseInt(matchId),
      scoreA,
      scoreB
    );

    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
}

/**
 * Calcula pontuação para um jogo específico
 * POST /scores/calculate/:matchId
 */
async function calculateMatchScores(req, res, next) {
  try {
    const { matchId } = req.params;
    const result = await scoreService.calculateMatchScores(parseInt(matchId));
    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
}

/**
 * Obtém total de pontos do usuário autenticado
 * GET /scores/me
 */
async function getMyTotalScore(req, res, next) {
  try {
    const userId = req.user.id;
    const score = await scoreService.getUserTotalScore(userId);
    return res.status(200).json(score);
  } catch (error) {
    return next(error);
  }
}

/**
 * Obtém detalhes dos scores do usuário autenticado
 * GET /scores/me/details
 */
async function getMyScores(req, res, next) {
  try {
    const userId = req.user.id;
    const scores = await scoreService.getUserScores(userId);
    return res.status(200).json(scores);
  } catch (error) {
    return next(error);
  }
}

/**
 * Obtém total de pontos de um usuário específico
 * GET /scores/user/:userId
 */
async function getUserScore(req, res, next) {
  try {
    const { userId } = req.params;
    const score = await scoreService.getUserTotalScore(parseInt(userId));
    return res.status(200).json(score);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  updateMatchResult,
  calculateMatchScores,
  getMyTotalScore,
  getMyScores,
  getUserScore,
};
