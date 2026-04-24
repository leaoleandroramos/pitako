require('dotenv').config();

const app = require('./src/app');

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`[api-users] Microserviço de Usuários rodando na porta ${PORT}`);
});
