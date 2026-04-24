const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Grupos da Copa do Mundo 2026
const groups = [
  {
    group: "A",
    teams: ["México", "África do Sul", "Coreia do Sul", "Repescagem Europa D"],
    matches: [
      { round: 1, team_a: "México", team_b: "África do Sul", match_date: "2026-06-11T16:00:00Z" },
      { round: 1, team_a: "Coreia do Sul", team_b: "Repescagem Europa D", match_date: "2026-06-11T19:00:00Z" },
      { round: 2, team_a: "México", team_b: "Coreia do Sul", match_date: "2026-06-15T16:00:00Z" },
      { round: 2, team_a: "África do Sul", team_b: "Repescagem Europa D", match_date: "2026-06-15T19:00:00Z" },
      { round: 3, team_a: "México", team_b: "Repescagem Europa D", match_date: "2026-06-19T16:00:00Z" },
      { round: 3, team_a: "África do Sul", team_b: "Coreia do Sul", match_date: "2026-06-19T16:00:00Z" }
    ]
  },
  {
    group: "B",
    teams: ["Inglaterra", "EUA", "Irã", "País de Gales"],
    matches: [
      { round: 1, team_a: "Inglaterra", team_b: "Irã", match_date: "2026-06-12T13:00:00Z" },
      { round: 1, team_a: "EUA", team_b: "País de Gales", match_date: "2026-06-12T19:00:00Z" },
      { round: 2, team_a: "Inglaterra", team_b: "EUA", match_date: "2026-06-16T19:00:00Z" },
      { round: 2, team_a: "País de Gales", team_b: "Irã", match_date: "2026-06-16T16:00:00Z" },
      { round: 3, team_a: "Inglaterra", team_b: "País de Gales", match_date: "2026-06-20T20:00:00Z" },
      { round: 3, team_a: "Irã", team_b: "EUA", match_date: "2026-06-20T20:00:00Z" }
    ]
  },
  {
    group: "C",
    teams: ["Argentina", "Arábia Saudita", "Polônia", "Austrália"],
    matches: [
      { round: 1, team_a: "Argentina", team_b: "Arábia Saudita", match_date: "2026-06-12T10:00:00Z" },
      { round: 1, team_a: "Polônia", team_b: "Austrália", match_date: "2026-06-12T16:00:00Z" },
      { round: 2, team_a: "Argentina", team_b: "Polônia", match_date: "2026-06-16T13:00:00Z" },
      { round: 2, team_a: "Austrália", team_b: "Arábia Saudita", match_date: "2026-06-16T10:00:00Z" },
      { round: 3, team_a: "Argentina", team_b: "Austrália", match_date: "2026-06-20T16:00:00Z" },
      { round: 3, team_a: "Polônia", team_b: "Arábia Saudita", match_date: "2026-06-20T16:00:00Z" }
    ]
  },
  {
    group: "D",
    teams: ["França", "Dinamarca", "Tunísia", "Peru"],
    matches: [
      { round: 1, team_a: "França", team_b: "Peru", match_date: "2026-06-13T16:00:00Z" },
      { round: 1, team_a: "Dinamarca", team_b: "Tunísia", match_date: "2026-06-13T13:00:00Z" },
      { round: 2, team_a: "França", team_b: "Dinamarca", match_date: "2026-06-17T16:00:00Z" },
      { round: 2, team_a: "Tunísia", team_b: "Peru", match_date: "2026-06-17T13:00:00Z" },
      { round: 3, team_a: "França", team_b: "Tunísia", match_date: "2026-06-21T16:00:00Z" },
      { round: 3, team_a: "Peru", team_b: "Dinamarca", match_date: "2026-06-21T16:00:00Z" }
    ]
  },
  {
    group: "E",
    teams: ["Espanha", "Alemanha", "Japão", "Costa Rica"],
    matches: [
      { round: 1, team_a: "Alemanha", team_b: "Japão", match_date: "2026-06-13T19:00:00Z" },
      { round: 1, team_a: "Espanha", team_b: "Costa Rica", match_date: "2026-06-13T22:00:00Z" },
      { round: 2, team_a: "Espanha", team_b: "Alemanha", match_date: "2026-06-17T19:00:00Z" },
      { round: 2, team_a: "Japão", team_b: "Costa Rica", match_date: "2026-06-17T10:00:00Z" },
      { round: 3, team_a: "Espanha", team_b: "Japão", match_date: "2026-06-21T20:00:00Z" },
      { round: 3, team_a: "Costa Rica", team_b: "Alemanha", match_date: "2026-06-21T20:00:00Z" }
    ]
  },
  {
    group: "F",
    teams: ["Bélgica", "Croácia", "Marrocos", "Canadá"],
    matches: [
      { round: 1, team_a: "Marrocos", team_b: "Croácia", match_date: "2026-06-14T10:00:00Z" },
      { round: 1, team_a: "Bélgica", team_b: "Canadá", match_date: "2026-06-14T19:00:00Z" },
      { round: 2, team_a: "Bélgica", team_b: "Marrocos", match_date: "2026-06-18T13:00:00Z" },
      { round: 2, team_a: "Croácia", team_b: "Canadá", match_date: "2026-06-18T16:00:00Z" },
      { round: 3, team_a: "Bélgica", team_b: "Croácia", match_date: "2026-06-22T16:00:00Z" },
      { round: 3, team_a: "Canadá", team_b: "Marrocos", match_date: "2026-06-22T16:00:00Z" }
    ]
  },
  {
    group: "G",
    teams: ["Brasil", "Sérvia", "Suíça", "Camarões"],
    matches: [
      { round: 1, team_a: "Brasil", team_b: "Sérvia", match_date: "2026-06-14T16:00:00Z" },
      { round: 1, team_a: "Suíça", team_b: "Camarões", match_date: "2026-06-14T10:00:00Z" },
      { round: 2, team_a: "Brasil", team_b: "Suíça", match_date: "2026-06-18T16:00:00Z" },
      { round: 2, team_a: "Camarões", team_b: "Sérvia", match_date: "2026-06-18T10:00:00Z" },
      { round: 3, team_a: "Brasil", team_b: "Camarões", match_date: "2026-06-22T20:00:00Z" },
      { round: 3, team_a: "Sérvia", team_b: "Suíça", match_date: "2026-06-22T20:00:00Z" }
    ]
  },
  {
    group: "H",
    teams: ["Portugal", "Uruguai", "Gana", "Equador"],
    matches: [
      { round: 1, team_a: "Uruguai", team_b: "Equador", match_date: "2026-06-15T13:00:00Z" },
      { round: 1, team_a: "Portugal", team_b: "Gana", match_date: "2026-06-15T16:00:00Z" },
      { round: 2, team_a: "Portugal", team_b: "Uruguai", match_date: "2026-06-19T19:00:00Z" },
      { round: 2, team_a: "Gana", team_b: "Equador", match_date: "2026-06-19T13:00:00Z" },
      { round: 3, team_a: "Portugal", team_b: "Equador", match_date: "2026-06-23T16:00:00Z" },
      { round: 3, team_a: "Gana", team_b: "Uruguai", match_date: "2026-06-23T16:00:00Z" }
    ]
  }
];

// Badges disponíveis
const badges = [
  {
    code: 'FIRST_HIT',
    name: 'Primeiro Acerto',
    description: 'Acertou o resultado pela primeira vez',
    icon: '🎯',
    category: 'achievement'
  },
  {
    code: 'STREAK_3',
    name: 'Sequência de 3',
    description: 'Acertou o resultado de 3 jogos consecutivos',
    icon: '🔥',
    category: 'streak'
  },
  {
    code: 'STREAK_5',
    name: 'Sequência de 5',
    description: 'Acertou o resultado de 5 jogos consecutivos',
    icon: '⚡',
    category: 'streak'
  },
  {
    code: 'STREAK_10',
    name: 'Sequência de 10',
    description: 'Acertou o resultado de 10 jogos consecutivos',
    icon: '💫',
    category: 'streak'
  },
  {
    code: 'EXACT_5',
    name: '5 Placares Exatos',
    description: 'Acertou o placar exato de 5 jogos',
    icon: '🎪',
    category: 'accuracy'
  },
  {
    code: 'EXACT_10',
    name: '10 Placares Exatos',
    description: 'Acertou o placar exato de 10 jogos',
    icon: '🏆',
    category: 'accuracy'
  },
  {
    code: 'EXACT_20',
    name: '20 Placares Exatos',
    description: 'Acertou o placar exato de 20 jogos',
    icon: '👑',
    category: 'accuracy'
  },
  {
    code: 'ROOKIE',
    name: 'Novato',
    description: 'Fez seu primeiro palpite',
    icon: '🌱',
    category: 'achievement'
  },
  {
    code: 'VETERAN',
    name: 'Veterano',
    description: 'Fez 20 palpites',
    icon: '⭐',
    category: 'achievement'
  },
  {
    code: 'SHARPSHOOTER',
    name: 'Atirador de Elite',
    description: '90% de acerto com no mínimo 10 palpites',
    icon: '🎖️',
    category: 'accuracy'
  }
];

async function main() {
  console.log('🌱 Iniciando seed da Copa do Mundo 2026...');

  // Limpar badges e matches existentes
  await prisma.userBadge.deleteMany();
  await prisma.badge.deleteMany();
  await prisma.match.deleteMany();
  console.log('✅ Dados limpos');

  // Criar badges
  console.log('\n🏅 Criando badges...');
  for (const badge of badges) {
    await prisma.badge.create({
      data: badge
    });
  }
  console.log(`✅ ${badges.length} badges criados`);

  let totalMatches = 0;

  // Criar matches de todos os grupos
  for (const groupData of groups) {
    console.log(`\n📋 Criando jogos do Grupo ${groupData.group}...`);
    
    for (const match of groupData.matches) {
      await prisma.match.create({
        data: {
          groupName: groupData.group,
          round: match.round,
          teamA: match.team_a,
          teamB: match.team_b,
          matchDate: new Date(match.match_date),
          status: 'scheduled',
          scoreA: null,
          scoreB: null
        }
      });
      totalMatches++;
    }
    
    console.log(`   ✅ ${groupData.matches.length} jogos criados`);
  }

  console.log(`\n🎉 Seed concluído! ${totalMatches} partidas criadas`);
  console.log(`📊 ${groups.length} grupos (A-${groups[groups.length - 1].group})`);
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
