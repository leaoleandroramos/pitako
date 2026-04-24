const prisma = require('../lib/prisma');

/**
 * BadgeService - Gerencia o sistema de gamificação/badges
 * 
 * Regras de badges:
 * - FIRST_HIT: Primeiro acerto de resultado
 * - STREAK_3/5/10: Sequências de acertos consecutivos
 * - EXACT_5/10/20: Placares exatos
 * - ROOKIE: Primeiro palpite
 * - VETERAN: 20 palpites
 * - SHARPSHOOTER: 90% de acerto (mínimo 10 palpites)
 */

class BadgeService {
  /**
   * Verifica e concede badges para um usuário
   * @param {number} userId - ID do usuário
   * @returns {Promise<Array>} - Badges conquistados (novos)
   */
  async checkAndAwardBadges(userId) {
    const newBadges = [];

    // Buscar pontuações do usuário ordenadas por data
    const scores = await prisma.score.findMany({
      where: { userId },
      orderBy: { createdAt: 'asc' },
      include: {
        match: true
      }
    });

    // Buscar badges já conquistados
    const userBadges = await prisma.userBadge.findMany({
      where: { userId },
      include: { badge: true }
    });

    const hasBadge = (code) => userBadges.some(ub => ub.badge.code === code);

    // 1. Badge ROOKIE - Primeiro palpite
    if (!hasBadge('ROOKIE')) {
      const predictionCount = await prisma.prediction.count({
        where: { userId }
      });

      if (predictionCount >= 1) {
        const badge = await this.awardBadge(userId, 'ROOKIE');
        newBadges.push(badge);
      }
    }

    // 2. Badge VETERAN - 20 palpites
    if (!hasBadge('VETERAN')) {
      const predictionCount = await prisma.prediction.count({
        where: { userId }
      });

      if (predictionCount >= 20) {
        const badge = await this.awardBadge(userId, 'VETERAN');
        newBadges.push(badge);
      }
    }

    // 3. Badge FIRST_HIT - Primeiro acerto
    if (!hasBadge('FIRST_HIT')) {
      const hasHit = scores.some(score => score.points > 0);

      if (hasHit) {
        const badge = await this.awardBadge(userId, 'FIRST_HIT');
        newBadges.push(badge);
      }
    }

    // 4. Badges de SEQUÊNCIA (STREAK)
    const streaks = this.calculateStreaks(scores);
    const currentStreak = streaks.current;

    if (currentStreak >= 3 && !hasBadge('STREAK_3')) {
      const badge = await this.awardBadge(userId, 'STREAK_3');
      newBadges.push(badge);
    }

    if (currentStreak >= 5 && !hasBadge('STREAK_5')) {
      const badge = await this.awardBadge(userId, 'STREAK_5');
      newBadges.push(badge);
    }

    if (currentStreak >= 10 && !hasBadge('STREAK_10')) {
      const badge = await this.awardBadge(userId, 'STREAK_10');
      newBadges.push(badge);
    }

    // 5. Badges de PLACAR EXATO (EXACT)
    const exactCount = scores.filter(score => score.points === 10).length;

    if (exactCount >= 5 && !hasBadge('EXACT_5')) {
      const badge = await this.awardBadge(userId, 'EXACT_5');
      newBadges.push(badge);
    }

    if (exactCount >= 10 && !hasBadge('EXACT_10')) {
      const badge = await this.awardBadge(userId, 'EXACT_10');
      newBadges.push(badge);
    }

    if (exactCount >= 20 && !hasBadge('EXACT_20')) {
      const badge = await this.awardBadge(userId, 'EXACT_20');
      newBadges.push(badge);
    }

    // 6. Badge SHARPSHOOTER - 90% de acerto (mínimo 10 palpites)
    if (!hasBadge('SHARPSHOOTER') && scores.length >= 10) {
      const hits = scores.filter(score => score.points > 0).length;
      const accuracy = (hits / scores.length) * 100;

      if (accuracy >= 90) {
        const badge = await this.awardBadge(userId, 'SHARPSHOOTER');
        newBadges.push(badge);
      }
    }

    return newBadges;
  }

  /**
   * Concede um badge específico para um usuário
   * @param {number} userId - ID do usuário
   * @param {string} badgeCode - Código do badge
   * @returns {Promise<Object>} - Badge concedido
   */
  async awardBadge(userId, badgeCode) {
    const badge = await prisma.badge.findUnique({
      where: { code: badgeCode }
    });

    if (!badge) {
      throw new Error(`Badge ${badgeCode} não encontrado`);
    }

    // Verificar se já possui
    const existing = await prisma.userBadge.findFirst({
      where: {
        userId,
        badgeId: badge.id
      }
    });

    if (existing) {
      return null;
    }

    // Conceder badge
    const userBadge = await prisma.userBadge.create({
      data: {
        userId,
        badgeId: badge.id
      },
      include: {
        badge: true
      }
    });

    return userBadge;
  }

  /**
   * Calcula sequências de acertos
   * @param {Array} scores - Pontuações do usuário
   * @returns {Object} - { current, max }
   */
  calculateStreaks(scores) {
    let currentStreak = 0;
    let maxStreak = 0;
    let tempStreak = 0;

    for (let i = 0; i < scores.length; i++) {
      if (scores[i].points > 0) {
        tempStreak++;
        maxStreak = Math.max(maxStreak, tempStreak);
      } else {
        tempStreak = 0;
      }
    }

    // Verificar se a sequência atual está ativa (últimos jogos)
    for (let i = scores.length - 1; i >= 0; i--) {
      if (scores[i].points > 0) {
        currentStreak++;
      } else {
        break;
      }
    }

    return {
      current: currentStreak,
      max: maxStreak
    };
  }

  /**
   * Busca todos os badges de um usuário
   * @param {number} userId - ID do usuário
   * @returns {Promise<Array>} - Badges do usuário
   */
  async getUserBadges(userId) {
    const userBadges = await prisma.userBadge.findMany({
      where: { userId },
      include: {
        badge: true
      },
      orderBy: {
        earnedAt: 'desc'
      }
    });

    return userBadges;
  }

  /**
   * Busca todos os badges disponíveis
   * @returns {Promise<Array>} - Todos os badges
   */
  async getAllBadges() {
    const badges = await prisma.badge.findMany({
      orderBy: {
        category: 'asc'
      }
    });

    return badges;
  }

  /**
   * Busca estatísticas de badges de um usuário
   * @param {number} userId - ID do usuário
   * @returns {Promise<Object>} - Estatísticas
   */
  async getUserBadgeStats(userId) {
    const [userBadges, totalBadges, scores] = await Promise.all([
      this.getUserBadges(userId),
      prisma.badge.count(),
      prisma.score.findMany({
        where: { userId }
      })
    ]);

    const streaks = this.calculateStreaks(scores);
    const exactCount = scores.filter(s => s.points === 10).length;
    const totalHits = scores.filter(s => s.points > 0).length;
    const accuracy = scores.length > 0 ? (totalHits / scores.length) * 100 : 0;

    return {
      earned: userBadges.length,
      total: totalBadges,
      progress: Math.round((userBadges.length / totalBadges) * 100),
      stats: {
        currentStreak: streaks.current,
        maxStreak: streaks.max,
        exactCount,
        accuracy: Math.round(accuracy * 100) / 100
      }
    };
  }
}

module.exports = new BadgeService();
