const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function test() {
  console.log('🔍 Testando dados da Copa do Mundo 2026...\n');

  // Total de matches
  const total = await prisma.match.count();
  console.log(`✅ Total de partidas: ${total}`);

  // Matches do Grupo G (Brasil)
  const grupoG = await prisma.match.findMany({
    where: { groupName: 'G' },
    orderBy: { round: 'asc' }
  });

  console.log('\n🇧🇷 Jogos do Grupo G (Brasil):');
  grupoG.forEach(match => {
    console.log(`   Rodada ${match.round}: ${match.teamA} x ${match.teamB}`);
    console.log(`   📅 ${match.matchDate.toLocaleString('pt-BR')}`);
    console.log(`   Status: ${match.status}\n`);
  });

  // Jogos por data
  const primeiraData = await prisma.match.findMany({
    where: {
      matchDate: {
        gte: new Date('2026-06-11T00:00:00Z'),
        lt: new Date('2026-06-12T00:00:00Z')
      }
    },
    orderBy: { matchDate: 'asc' }
  });

  console.log(`\n📅 Jogos do primeiro dia (11/06/2026): ${primeiraData.length} partidas`);
  primeiraData.forEach(match => {
    console.log(`   • ${match.teamA} x ${match.teamB} (Grupo ${match.groupName})`);
  });

  console.log('\n✅ Tudo funcionando perfeitamente!');
  
  await prisma.$disconnect();
}

test().catch(console.error);
