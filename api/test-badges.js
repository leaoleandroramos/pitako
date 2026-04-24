const axios = require('axios');

const API_URL = 'http://localhost:3001';

async function testBadges() {
  console.log('═══════════════════════════════════════════════════════════');
  console.log('🏅 TESTE DO SISTEMA DE BADGES');
  console.log('═══════════════════════════════════════════════════════════\n');

  try {
    // 1. Listar todos os badges disponíveis
    console.log('1️⃣ Buscando todos os badges disponíveis...\n');
    
    const badgesResponse = await axios.get(`${API_URL}/badges`);
    console.log('✅ Badges disponíveis:');
    badgesResponse.data.badges.forEach(badge => {
      console.log(`   ${badge.icon} ${badge.name} (${badge.code})`);
      console.log(`      ${badge.description}`);
      console.log(`      Categoria: ${badge.category}\n`);
    });

    // 2. Registrar ou fazer login de um usuário
    console.log('2️⃣ Registrando/Fazendo login...\n');
    
    let token;
    
    try {
      // Tentar registrar
      const registerResponse = await axios.post(`${API_URL}/auth/register`, {
        name: 'João Teste',
        email: 'joao.teste@email.com',
        password: '123456'
      });
      token = registerResponse.data.token;
      console.log('✅ Usuário registrado com sucesso!\n');
    } catch (error) {
      if (error.response?.status === 400 || error.response?.status === 409) {
        // Usuário já existe, fazer login
        const loginResponse = await axios.post(`${API_URL}/auth/login`, {
          email: 'joao.teste@email.com',
          password: '123456'
        });
        token = loginResponse.data.token;
        console.log('✅ Login realizado com sucesso!\n');
      } else {
        throw error;
      }
    }

    // 3. Verificar badges do usuário
    console.log('3️⃣ Verificando badges do usuário...\n');
    
    const myBadgesResponse = await axios.get(`${API_URL}/badges/me`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Badges conquistados:', myBadgesResponse.data.badges.length);
    if (myBadgesResponse.data.badges.length > 0) {
      myBadgesResponse.data.badges.forEach(ub => {
        console.log(`   ${ub.badge.icon} ${ub.badge.name}`);
        console.log(`      Conquistado em: ${new Date(ub.earnedAt).toLocaleString('pt-BR')}\n`);
      });
    }

    console.log('📊 Estatísticas:');
    console.log(`   Badges conquistados: ${myBadgesResponse.data.stats.earned}/${myBadgesResponse.data.stats.total}`);
    console.log(`   Progresso: ${myBadgesResponse.data.stats.progress}%`);
    console.log(`   Sequência atual: ${myBadgesResponse.data.stats.stats.currentStreak}`);
    console.log(`   Maior sequência: ${myBadgesResponse.data.stats.stats.maxStreak}`);
    console.log(`   Placares exatos: ${myBadgesResponse.data.stats.stats.exactCount}`);
    console.log(`   Precisão: ${myBadgesResponse.data.stats.stats.accuracy}%\n`);

    // 4. Forçar verificação de badges
    console.log('4️⃣ Verificando novos badges...\n');
    
    const checkResponse = await axios.post(`${API_URL}/badges/check`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log(`✅ ${checkResponse.data.message}`);
    if (checkResponse.data.badges.length > 0) {
      console.log('🎉 Novos badges conquistados:');
      checkResponse.data.badges.forEach(ub => {
        console.log(`   ${ub.badge.icon} ${ub.badge.name}`);
      });
    }

    console.log('\n═══════════════════════════════════════════════════════════');
    console.log('✅ Teste concluído com sucesso!');
    console.log('═══════════════════════════════════════════════════════════\n');

  } catch (error) {
    console.error('\n❌ Erro:', error.response?.data || error.message);
    process.exit(1);
  }
}

testBadges();
