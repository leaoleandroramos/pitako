/**
 * Script para testar endpoints de ranking
 * Executa: node api/test-ranking.js
 */

const { PrismaClient } = require('@prisma/client');
const rankingService = require('./src/services/rankingService');

const prisma = new PrismaClient();

async function main() {
  console.log('═══════════════════════════════════════════════════════════');
  console.log('🏆 TESTE DO SISTEMA DE RANKING');
  console.log('═══════════════════════════════════════════════════════════\n');

  try {
    // 1. Buscar ranking geral
    console.log('1️⃣ Buscando ranking geral...\n');
    const ranking = await rankingService.getRanking();

    if (ranking.length === 0) {
      console.log('❌ Nenhum usuário no ranking.');
      console.log('💡 Certifique-se de que existem usuários e pontuações cadastradas.\n');
      return;
    }

    console.log('✅ Ranking obtido com sucesso!\n');
    console.log('┌──────┬─────────────────────────────┬────────┬──────────┬──────────┐');
    console.log('│ Pos. │ Nome                        │ Pontos │ Palpites │ Pontuados│');
    console.log('├──────┼─────────────────────────────┼────────┼──────────┼──────────┤');

    ranking.forEach((user) => {
      const pos = String(user.position).padEnd(4, ' ');
      const name = user.name.substring(0, 27).padEnd(27, ' ');
      const points = String(user.totalPoints).padEnd(6, ' ');
      const predictions = String(user.totalPredictions).padEnd(8, ' ');
      const scored = String(user.matchesScored).padEnd(8, ' ');

      const medal = user.position === 1 ? '🥇' : user.position === 2 ? '🥈' : user.position === 3 ? '🥉' : '  ';

      console.log(`│ ${medal}${pos}│ ${name} │ ${points} │ ${predictions} │ ${scored} │`);
    });

    console.log('└──────┴─────────────────────────────┴────────┴──────────┴──────────┘\n');

    // 2. Buscar posição de um usuário específico
    if (ranking.length > 0) {
      const firstUser = ranking[0];
      console.log('2️⃣ Buscando posição de um usuário específico...\n');
      const userPosition = await rankingService.getUserRankingPosition(firstUser.userId);

      console.log('✅ Posição do usuário obtida:');
      console.log(`   Usuário: ${userPosition.name}`);
      console.log(`   Posição: #${userPosition.position}`);
      console.log(`   Pontos: ${userPosition.totalPoints}`);
      console.log(`   Palpites: ${userPosition.totalPredictions}`);
      console.log(`   Jogos Pontuados: ${userPosition.matchesScored}\n`);
    }

    // 3. Validar ordenação
    console.log('3️⃣ Validando ordenação...\n');
    let isCorrect = true;
    for (let i = 0; i < ranking.length - 1; i++) {
      if (ranking[i].totalPoints < ranking[i + 1].totalPoints) {
        console.log(`❌ Erro: ${ranking[i].name} (${ranking[i].totalPoints} pts) está acima de ${ranking[i + 1].name} (${ranking[i + 1].totalPoints} pts)`);
        isCorrect = false;
      }
    }

    if (isCorrect) {
      console.log('✅ Ordenação está correta!\n');
    }

    // 4. Estatísticas gerais
    console.log('4️⃣ Estatísticas gerais:\n');
    const totalUsers = ranking.length;
    const totalPoints = ranking.reduce((sum, u) => sum + u.totalPoints, 0);
    const totalPredictions = ranking.reduce((sum, u) => sum + u.totalPredictions, 0);
    const avgPoints = totalUsers > 0 ? (totalPoints / totalUsers).toFixed(2) : 0;

    console.log(`   Total de usuários: ${totalUsers}`);
    console.log(`   Pontos totais: ${totalPoints}`);
    console.log(`   Palpites totais: ${totalPredictions}`);
    console.log(`   Média de pontos: ${avgPoints}\n`);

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
