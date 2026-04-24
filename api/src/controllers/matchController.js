const matchService = require('../services/matchService');
const scoreService = require('../services/scoreService');

async function listMatches(req, res, next) {
  try {
    const { date, group, round } = req.query;

    const matches = await matchService.getMatches(date, group, round);
    return res.status(200).json(matches);
  } catch (error) {
    return next(error);
  }
}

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

module.exports = { listMatches, updateMatchResult };
