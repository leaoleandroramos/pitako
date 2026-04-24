const prisma = require('../lib/prisma');

/**
 * Obtém o ranking geral de usuários
 * Ordena por pontuação total (desc)
 */
async function getRanking() {
  // Buscar todos os usuários
  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });

  // Calcular pontuação de cada usuário
  const ranking = await Promise.all(
    users.map(async (user) => {
      const scores = await prisma.score.findMany({
        where: { userId: user.id },
      });

      const totalPoints = scores.reduce((sum, score) => sum + score.points, 0);
      const predictions = await prisma.prediction.findMany({
        where: { userId: user.id },
      });

      return {
        userId: user.id,
        name: user.name,
        email: user.email,
        totalPoints,
        totalPredictions: predictions.length,
        matchesScored: scores.length,
        createdAt: user.createdAt,
      };
    })
  );

  // Ordenar por pontuação (desc), depois por número de palpites (desc)
  ranking.sort((a, b) => {
    if (b.totalPoints !== a.totalPoints) {
      return b.totalPoints - a.totalPoints;
    }
    return b.totalPredictions - a.totalPredictions;
  });

  // Adicionar posição no ranking
  return ranking.map((user, index) => ({
    position: index + 1,
    ...user,
  }));
}

/**
 * Obtém a posição de um usuário específico no ranking
 */
async function getUserRankingPosition(userId) {
  const ranking = await getRanking();
  const userRanking = ranking.find((u) => u.userId === userId);

  if (!userRanking) {
    return null;
  }

  return userRanking;
}

module.exports = {
  getRanking,
  getUserRankingPosition,
};
