const prisma = require('../lib/prisma');
const badgeService = require('./badgeService');

/**
 * Calcula os pontos de um palpite baseado no resultado do jogo
 * 
 * Regras:
 * - Placar exato = 10 pontos
 * - Empate correto = 7 pontos
 * - Vitória correta = 5 pontos
 * - Erro = 0 pontos
 */
function calculatePoints(predictedScoreA, predictedScoreB, actualScoreA, actualScoreB) {
  // Placar exato
  if (predictedScoreA === actualScoreA && predictedScoreB === actualScoreB) {
    return 10;
  }

  const predictedDiff = predictedScoreA - predictedScoreB;
  const actualDiff = actualScoreA - actualScoreB;

  // Empate correto
  if (predictedDiff === 0 && actualDiff === 0) {
    return 7;
  }

  // Vitória correta (mesmo vencedor)
  if ((predictedDiff > 0 && actualDiff > 0) || (predictedDiff < 0 && actualDiff < 0)) {
    return 5;
  }

  // Nenhum acerto
  return 0;
}

/**
 * Calcula e salva a pontuação para todos os palpites de um jogo
 */
async function calculateMatchScores(matchId) {
  // 1. Buscar o jogo
  const match = await prisma.match.findUnique({
    where: { id: matchId },
  });

  if (!match) {
    throw new Error('Jogo não encontrado');
  }

  // 2. Verificar se o jogo tem resultado
  if (match.scoreA === null || match.scoreB === null) {
    throw new Error('O jogo ainda não tem resultado definido');
  }

  // 3. Buscar todos os palpites deste jogo
  const predictions = await prisma.prediction.findMany({
    where: { matchId },
  });

  if (predictions.length === 0) {
    return { message: 'Nenhum palpite encontrado para este jogo', scoresCalculated: 0 };
  }

  // 4. Calcular pontos para cada palpite
  const results = [];

  for (const prediction of predictions) {
    const points = calculatePoints(
      prediction.predictedScoreA,
      prediction.predictedScoreB,
      match.scoreA,
      match.scoreB
    );

    // Atualizar o campo points na prediction
    await prisma.prediction.update({
      where: { id: prediction.id },
      data: { points },
    });

    // Verificar se já existe um score para este usuário/jogo
    const existingScore = await prisma.score.findUnique({
      where: {
        userId_matchId: {
          userId: prediction.userId,
          matchId: matchId,
        },
      },
    });

    if (existingScore) {
      // Atualizar score existente
      await prisma.score.update({
        where: { id: existingScore.id },
        data: { points },
      });
    } else {
      // Criar novo score
      await prisma.score.create({
        data: {
          userId: prediction.userId,
          matchId: matchId,
          points,
        },
      });
    }

    results.push({
      userId: prediction.userId,
      points,
    });
  }

  // 5. Verificar e conceder badges para cada usuário
  const uniqueUserIds = [...new Set(predictions.map(p => p.userId))];
  const badgesAwarded = [];

  for (const userId of uniqueUserIds) {
    try {
      const newBadges = await badgeService.checkAndAwardBadges(userId);
      if (newBadges.length > 0) {
        badgesAwarded.push({
          userId,
          badges: newBadges
        });
      }
    } catch (error) {
      console.error(`Erro ao verificar badges do usuário ${userId}:`, error);
    }
  }

  return {
    message: 'Pontuação calculada com sucesso',
    scoresCalculated: results.length,
    results,
    badgesAwarded: badgesAwarded.length > 0 ? badgesAwarded : undefined
  };
}

/**
 * Obtém o total de pontos de um usuário
 */
async function getUserTotalScore(userId) {
  const scores = await prisma.score.findMany({
    where: { userId },
  });

  const totalPoints = scores.reduce((sum, score) => sum + score.points, 0);

  return {
    userId,
    totalPoints,
    matchesScored: scores.length,
  };
}

/**
 * Obtém todos os scores de um usuário com detalhes
 */
async function getUserScores(userId) {
  const scores = await prisma.score.findMany({
    where: { userId },
    include: {
      match: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return scores;
}

/**
 * Atualiza resultado de um jogo e calcula pontuação
 */
async function updateMatchResult(matchId, scoreA, scoreB) {
  // 1. Atualizar o jogo
  const match = await prisma.match.update({
    where: { id: matchId },
    data: {
      scoreA,
      scoreB,
      status: 'finished',
    },
  });

  // 2. Calcular pontuação para todos os palpites
  const scoringResult = await calculateMatchScores(matchId);

  return {
    match,
    scoring: scoringResult,
  };
}

module.exports = {
  calculatePoints,
  calculateMatchScores,
  getUserTotalScore,
  getUserScores,
  updateMatchResult,
};
