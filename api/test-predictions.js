const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function testPredictions() {
  console.log('🧪 Testando Predictions...\n');

  try {
    // 1. Buscar um usuário
    const user = await prisma.user.findFirst();
    if (!user) {
      console.log('❌ Nenhum usuário encontrado. Execute o seed primeiro.');
      return;
    }
    console.log(`✅ Usuário encontrado: ${user.name} (ID: ${user.id})`);

    // 2. Buscar jogos futuros
    const now = new Date();
    const futureMatches = await prisma.match.findMany({
      where: {
        matchDate: {
          gt: now,
        },
      },
      take: 3,
      orderBy: {
        matchDate: 'asc',
      },
    });

    if (futureMatches.length === 0) {
      console.log('❌ Nenhum jogo futuro encontrado.');
      return;
    }

    console.log(`\n✅ Jogos futuros encontrados: ${futureMatches.length}`);
    futureMatches.forEach((match) => {
      console.log(`   • ${match.teamA} x ${match.teamB} (ID: ${match.id})`);
      console.log(`     📅 ${match.matchDate.toLocaleString('pt-BR')}`);
    });

    // 3. Verificar palpites existentes
    const existingPredictions = await prisma.prediction.findMany({
      where: { userId: user.id },
      include: {
        match: true,
      },
    });

    console.log(`\n📊 Palpites do usuário: ${existingPredictions.length}`);
    if (existingPredictions.length > 0) {
      existingPredictions.forEach((pred) => {
        console.log(
          `   • ${pred.match.teamA} ${pred.predictedScoreA} x ${pred.predictedScoreB} ${pred.match.teamB}`
        );
      });
    }

    console.log('\n✅ Testes concluídos!\n');
    console.log('📝 Para testar a API:');
    console.log('   1. Faça login para obter o token');
    console.log('   2. POST /predictions com:');
    console.log('      {');
    console.log(`        "matchId": ${futureMatches[0].id},`);
    console.log('        "predictedScoreA": 2,');
    console.log('        "predictedScoreB": 1');
    console.log('      }');
    console.log('   3. GET /predictions - Para ver seus palpites');
  } catch (error) {
    console.error('❌ Erro:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

testPredictions();
