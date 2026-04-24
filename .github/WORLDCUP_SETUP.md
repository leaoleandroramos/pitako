# ⚽ Setup Copa do Mundo 2026

## 🎯 Mudanças Implementadas

A aplicação foi atualizada para trabalhar com dados da Copa do Mundo 2026.

### Estrutura de Dados Atualizada

**Campos do Match:**
- `groupName` - Nome do grupo (A, B, C, etc.)
- `round` - Rodada do grupo (1, 2, 3)
- `teamA` - Seleção A
- `teamB` - Seleção B
- `scoreA` - Gols da seleção A
- `scoreB` - Gols da seleção B
- `matchDate` - Data/hora do jogo
- `status` - Status do jogo (scheduled, live, finished)

### Dados de Seed

O arquivo `api/prisma/seed.js` contém dados de **8 grupos** (A-H) com **48 partidas** da fase de grupos:

- **Grupo A**: México, África do Sul, Coreia do Sul, Repescagem Europa D
- **Grupo B**: Inglaterra, EUA, Irã, País de Gales
- **Grupo C**: Argentina, Arábia Saudita, Polônia, Austrália
- **Grupo D**: França, Dinamarca, Tunísia, Peru
- **Grupo E**: Espanha, Alemanha, Japão, Costa Rica
- **Grupo F**: Bélgica, Croácia, Marrocos, Canadá
- **Grupo G**: Brasil, Sérvia, Suíça, Camarões
- **Grupo H**: Portugal, Uruguai, Gana, Equador

## 🚀 Como Aplicar as Mudanças

### 1. Certifique-se que o banco MySQL está rodando

```bash
# Inicie o MySQL no seu sistema
```

### 2. Execute a migration

```bash
cd api
npx prisma migrate dev --name update_matches_for_world_cup
```

### 3. Execute o seed para popular o banco

```bash
cd api
npx prisma db seed
```

Ou:

```bash
cd api
node prisma/seed.js
```

## 📡 Endpoints da API Atualizados

### GET /matches

**Query Parameters disponíveis:**

- `date` - Filtrar por data (formato: YYYY-MM-DD)
  ```
  GET /matches?date=2026-06-11
  ```

- `group` - Filtrar por grupo
  ```
  GET /matches?group=A
  ```

- `round` - Filtrar por rodada
  ```
  GET /matches?round=1
  ```

- Combinações:
  ```
  GET /matches?group=A&round=1
  GET /matches?group=G&round=2
  ```

## 📊 Exemplo de Resposta

```json
[
  {
    "id": 1,
    "groupName": "A",
    "round": 1,
    "teamA": "México",
    "teamB": "África do Sul",
    "scoreA": null,
    "scoreB": null,
    "matchDate": "2026-06-11T16:00:00.000Z",
    "status": "scheduled",
    "createdAt": "2026-04-13T...",
    "updatedAt": "2026-04-13T..."
  }
]
```

## 🎯 Próximos Passos

1. **Atualizar o Frontend** para exibir:
   - Informações de grupo
   - Rodada
   - Layout específico para Copa do Mundo

2. **Implementar Palpites** considerando:
   - Bloqueio após início do jogo
   - Um palpite por jogo por usuário

3. **Sistema de Pontuação** com as regras:
   - Vitória correta = 5 pontos
   - Empate correto = 7 pontos
   - Placar exato = 10 pontos

## 📝 Notas

- Os dados são mockados e podem ser ajustados conforme necessário
- As datas seguem o fuso UTC (Z)
- Você pode adicionar mais grupos editando `api/prisma/seed.js`
