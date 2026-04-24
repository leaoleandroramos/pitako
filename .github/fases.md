# 🤖 Pitako — Prompts para Copilot

Use os prompts abaixo diretamente no VS Code para gerar cada fase do projeto.

---

# 🧱 Fase 1 — Setup Backend

Crie uma API REST (diretorio /api) usando Node.js e Express com a seguinte estrutura:

* Arquitetura em camadas: controllers, services, repositories, middlewares
* Configuração de conexão com MySQL usando prisma
* Estrutura de pastas organizada
* Arquivo server.js inicial
* Middleware de tratamento de erros

Inclua:

* dotenv configurado
* CORS
* JSON parsing

---

# 🧱 Fase 1.1 — Setup Frontend

Crie um projeto Next.js (diretorio /app) com:

* App Router
* Redux Toolkit configurado
* Estrutura de pastas:

  * app/
  * components/
  * store/
  * services/
* Configuração inicial do store global
* Exemplo de slice (auth)

---

# 🔐 Fase 2 — Autenticação Backend

Implemente autenticação com:

* Cadastro com email e senha (hash com bcrypt)
* Login com JWT
* Middleware de autenticação
* Estrutura:

  * authController
  * authService

Inclua:

* geração de token
* validação de token

---

# 🔐 Fase 2.1 — Autenticação Frontend

Crie:

* Tela de login
* Integração com API
* Armazenamento de token
* Redux slice de autenticação
* Proteção de rotas

---

# 📅 Fase 3 — Matches (Backend)

Crie endpoints:

* GET /matches
* GET /matches?date=YYYY-MM-DD

Estruture:

* matchController
* matchService
* matchRepository

Inclua seed de dados mockados

---

# 📅 Fase 3.1 — Matches (Frontend)

Crie:

* Página listando jogos por data
* Consumo da API
* Estado global com Redux
* UI simples com flexbox

---

# 🎯 Fase 4 — Palpites (Backend)

Crie endpoint:

* POST /predictions

Regras:

* Um palpite por usuário por jogo
* Não permitir após início do jogo

Valide:

* usuário autenticado
* horário do jogo

---

# 🎯 Fase 4.1 — Palpites (Frontend)

Crie:

* Tela para registrar palpite
* Inputs de gols
* Integração com API
* Validação básica no frontend

---

# 🧮 Fase 5 — Pontuação

Implemente um service que:

* Recebe resultado do jogo
* Compara com palpites
* Aplica regras:

  * vitória correta = 5
  * empate = 7
  * placar exato = 10

Atualize tabela de pontuação

---

# 🏆 Fase 6 — Ranking

Crie endpoint:

* GET /ranking

Ordenado por:

* pontuação total desc

---

# 🏆 Fase 6.1 — Ranking Frontend

Crie:

* Página de ranking
* Lista de usuários
* Destaque do usuário logado

---

# 🏅 Fase 7 — Gamificação

Implemente:

* sistema de badges
* regras:

  * primeiro acerto
  * sequência de acertos
  * placar exato

Crie:

* badgeService

---

# 👤 Fase 8 — Perfil

Crie endpoint:

* GET /me

Retorne:

* dados do usuário
* pontuação
* badges
* histórico de palpites

---

# 👤 Fase 8.1 — Perfil Frontend

Crie:

* página de perfil
* exibição de:

  * pontuação
  * badges
  * histórico

---

# 🚀 Fase 9 — Refinamento

Melhore:

* loading states
* tratamento de erros
* UX geral
* responsividade
* organização de código

---

# 💡 Dica Final

Sempre peça ao Copilot:

"Use boas práticas, código limpo e separação de responsabilidades"
