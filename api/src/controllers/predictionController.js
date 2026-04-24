const predictionService = require('../services/predictionService');

async function createPrediction(req, res, next) {
  try {
    const userId = req.user.id;
    const { matchId, predictedScoreA, predictedScoreB } = req.body;

    // Validações básicas
    if (!matchId || predictedScoreA === undefined || predictedScoreB === undefined) {
      return res.status(400).json({
        error: {
          message: 'matchId, predictedScoreA e predictedScoreB são obrigatórios',
        },
      });
    }

    // Validar se são números
    if (!Number.isInteger(predictedScoreA) || !Number.isInteger(predictedScoreB)) {
      return res.status(400).json({
        error: {
          message: 'Os placares devem ser números inteiros',
        },
      });
    }

    const prediction = await predictionService.createPrediction(
      userId,
      matchId,
      predictedScoreA,
      predictedScoreB
    );

    return res.status(201).json(prediction);
  } catch (error) {
    return next(error);
  }
}

async function getUserPredictions(req, res, next) {
  try {
    const userId = req.user.id;
    const predictions = await predictionService.getUserPredictions(userId);
    return res.status(200).json(predictions);
  } catch (error) {
    return next(error);
  }
}

async function getMatchPredictions(req, res, next) {
  try {
    const { matchId } = req.params;
    const predictions = await predictionService.getMatchPredictions(parseInt(matchId));
    return res.status(200).json(predictions);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createPrediction,
  getUserPredictions,
  getMatchPredictions,
};
