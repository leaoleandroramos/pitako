const prisma = require('../lib/prisma');

async function findAll() {
  return prisma.match.findMany({
    orderBy: { matchDate: 'asc' },
  });
}

async function findByDate(date) {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  return prisma.match.findMany({
    where: {
      matchDate: {
        gte: startOfDay,
        lte: endOfDay,
      },
    },
    orderBy: { matchDate: 'asc' },
  });
}

async function findByGroup(groupName) {
  return prisma.match.findMany({
    where: { groupName },
    orderBy: [
      { round: 'asc' },
      { matchDate: 'asc' },
    ],
  });
}

async function findByRound(round) {
  return prisma.match.findMany({
    where: { round },
    orderBy: { matchDate: 'asc' },
  });
}

async function findByGroupAndRound(groupName, round) {
  return prisma.match.findMany({
    where: {
      groupName,
      round,
    },
    orderBy: { matchDate: 'asc' },
  });
}

async function createMatch(data) {
  return prisma.match.create({
    data,
  });
}

module.exports = { 
  findAll, 
  findByDate, 
  findByGroup, 
  findByRound, 
  findByGroupAndRound,
  createMatch 
};
