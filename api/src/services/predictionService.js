const predictionRepository = require('../repositories/predictionRepository');
const prisma = require('../lib/prisma');

async function createPrediction(userId, matchId, predictedScoreA, predictedScoreB) {
  // 1. Verificar se o jogo existe
  const match = await prisma.match.findUnique({
    where: { id: matchId },
  });

  if (!match) {
    throw new Error('Jogo não encontrado');
  }

  // 2. Verificar se já passou o horário do jogo
  const now = new Date();
  if (match.matchDate <= now) {
    throw new Error('Não é possível fazer palpite após o início do jogo');
  }

  // 3. Verificar se já existe palpite deste usuário para este jogo
  const existingPrediction = await predictionRepository.findByUserAndMatch(
    userId,
    matchId
  );

  if (existingPrediction) {
    throw new Error('Você já fez um palpite para este jogo');
  }

  // 4. Validar scores
  if (predictedScoreA < 0 || predictedScoreB < 0) {
    throw new Error('Os placares devem ser números positivos');
  }

  // 5. Criar o palpite
  return predictionRepository.create({
    userId,
    matchId,
    predictedScoreA,
    predictedScoreB,
  });
}

async function getUserPredictions(userId) {
  return predictionRepository.findByUser(userId);
}

async function getMatchPredictions(matchId) {
  return predictionRepository.findByMatch(matchId);
}

module.exports = {
  createPrediction,
  getUserPredictions,
  getMatchPredictions,
};
