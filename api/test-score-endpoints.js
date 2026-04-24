/**
 * Script para testar endpoints de pontuação
 * Executa: node api/test-score-endpoints.js
 */

const API_URL = 'http://localhost:3001';
let authToken = null;

async function login() {
  try {
    console.log('\n📝 Fazendo login...');
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'leao@teste.com',
        password: '123456',
      }),
    });
    const data = await response.json();
    authToken = data.token;
    console.log('✅ Login realizado com sucesso\n');
  } catch (error) {
    console.error('❌ Erro ao fazer login:', error.message);
    process.exit(1);
  }
}

async function getMyTotalScore() {
  try {
    console.log('📊 Buscando meu total de pontos...');
    const response = await fetch(`${API_URL}/scores/me`, {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    const data = await response.json();
    console.log('✅ Total de pontos:', JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('❌ Erro ao buscar total:', error.message);
  }
}

async function getMyScores() {
  try {
    console.log('\n📊 Buscando detalhes dos meus scores...');
    const response = await fetch(`${API_URL}/scores/me/details`, {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    const data = await response.json();
    console.log('✅ Scores detalhados:', JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('❌ Erro ao buscar detalhes:', error.message);
  }
}

async function updateMatchResult(matchId, scoreA, scoreB) {
  try {
    console.log(`\n🎯 Atualizando resultado do jogo ${matchId} para ${scoreA} x ${scoreB}...`);
    const response = await fetch(`${API_URL}/matches/${matchId}/result`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ scoreA, scoreB }),
    });
    const data = await response.json();
    console.log('✅ Resultado atualizado:', JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('❌ Erro ao atualizar resultado:', error.message);
  }
}

async function main() {
  console.log('═══════════════════════════════════════════════════════════');
  console.log('🧪 TESTE DOS ENDPOINTS DE PONTUAÇÃO');
  console.log('═══════════════════════════════════════════════════════════');

  await login();
  await getMyTotalScore();
  await getMyScores();

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('✅ Testes concluídos!');
  console.log('═══════════════════════════════════════════════════════════\n');
}

main();
