const prisma = require('../lib/prisma');

async function create(data) {
  return prisma.prediction.create({
    data,
    include: {
      match: true,
    },
  });
}

async function findByUserAndMatch(userId, matchId) {
  return prisma.prediction.findUnique({
    where: {
      userId_matchId: {
        userId,
        matchId,
      },
    },
    include: {
      match: true,
    },
  });
}

async function findByUser(userId) {
  return prisma.prediction.findMany({
    where: { userId },
    include: {
      match: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}

async function findByMatch(matchId) {
  return prisma.prediction.findMany({
    where: { matchId },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
}

async function update(id, data) {
  return prisma.prediction.update({
    where: { id },
    data,
    include: {
      match: true,
    },
  });
}

module.exports = {
  create,
  findByUserAndMatch,
  findByUser,
  findByMatch,
  update,
};
