/**
 * Script para testar o sistema de pontuação
 * Executa: node api/test-scoring.js
 */

const { PrismaClient } = require('@prisma/client');
const scoreService = require('./src/services/scoreService');

const prisma = new PrismaClient();

async function main() {
  console.log('═══════════════════════════════════════════════════════════');
  console.log('🧪 TESTE DO SISTEMA DE PONTUAÇÃO');
  console.log('═══════════════════════════════════════════════════════════\n');

  try {
    // 1. Buscar um jogo que tenha palpites
    console.log('1️⃣ Buscando jogo com palpites...');
    const matchWithPredictions = await prisma.match.findFirst({
      where: {
        predictions: {
          some: {},
        },
      },
      include: {
        predictions: {
          include: {
            user: {
              select: { name: true, email: true },
            },
          },
        },
      },
    });

    if (!matchWithPredictions) {
      console.log('❌ Nenhum jogo com palpites encontrado.');
      console.log('💡 Faça alguns palpites pela interface primeiro!\n');
      return;
    }

    console.log(`✅ Jogo encontrado: ${matchWithPredictions.teamA} vs ${matchWithPredictions.teamB}`);
    console.log(`   Palpites encontrados: ${matchWithPredictions.predictions.length}\n`);

    // 2. Exibir palpites atuais
    console.log('2️⃣ Palpites cadastrados:');
    matchWithPredictions.predictions.forEach((pred) => {
      console.log(`   - ${pred.user.name}: ${pred.predictedScoreA} x ${pred.predictedScoreB}`);
    });
    console.log('');

    // 3. Simular resultado do jogo
    const resultA = 2;
    const resultB = 1;
    console.log(`3️⃣ Simulando resultado do jogo: ${resultA} x ${resultB}\n`);

    // 4. Calcular pontuações
    console.log('4️⃣ Calculando pontuações...');
    const result = await scoreService.updateMatchResult(
      matchWithPredictions.id,
      resultA,
      resultB
    );

    console.log(`✅ Pontuações calculadas para ${result.scoring.scoresCalculated} palpites\n`);

    // 5. Exibir pontuações
    console.log('5️⃣ Resultado da pontuação:');
    console.log('   ┌─────────────────────────────┬────────┬────────────┐');
    console.log('   │ Usuário                     │ Palpite│ Pontos     │');
    console.log('   ├─────────────────────────────┼────────┼────────────┤');

    const scoresData = await prisma.prediction.findMany({
      where: { matchId: matchWithPredictions.id },
      include: {
        user: {
          select: { name: true },
        },
      },
    });

    scoresData.forEach((pred) => {
      const userName = pred.user.name.padEnd(27, ' ');
      const prediction = `${pred.predictedScoreA}x${pred.predictedScoreB}`.padEnd(8, ' ');
      const points = String(pred.points || 0).padEnd(10, ' ');
      console.log(`   │ ${userName} │ ${prediction}│ ${points} │`);
    });
    console.log('   └─────────────────────────────┴────────┴────────────┘\n');

    // 6. Mostrar totais por usuário
    console.log('6️⃣ Total de pontos por usuário:');
    const users = await prisma.user.findMany({
      select: { id: true, name: true },
    });

    for (const user of users) {
      const total = await scoreService.getUserTotalScore(user.id);
      if (total.totalPoints > 0) {
        console.log(`   - ${user.name}: ${total.totalPoints} pontos (${total.matchesScored} jogos pontuados)`);
      }
    }
    console.log('');

    // 7. Testar regras de pontuação
    console.log('7️⃣ Teste das regras de pontuação:');
    console.log('   Resultado real: 2 x 1');
    console.log('   ┌──────────────┬────────────────────────────┐');
    console.log('   │ Palpite      │ Pontos                     │');
    console.log('   ├──────────────┼────────────────────────────┤');
    console.log(`   │ 2 x 1        │ ${scoreService.calculatePoints(2, 1, 2, 1)} (placar exato)       │`);
    console.log(`   │ 1 x 1        │ ${scoreService.calculatePoints(1, 1, 2, 1)} (empate errado)      │`);
    console.log(`   │ 3 x 0        │ ${scoreService.calculatePoints(3, 0, 2, 1)} (vitória correta)    │`);
    console.log(`   │ 0 x 2        │ ${scoreService.calculatePoints(0, 2, 2, 1)} (vencedor errado)    │`);
    console.log('   └──────────────┴────────────────────────────┘\n');

    console.log('═══════════════════════════════════════════════════════════');
    console.log('✅ Teste concluído com sucesso!');
    console.log('═══════════════════════════════════════════════════════════\n');
  } catch (error) {
    console.error('❌ Erro durante o teste:', error.message);
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
