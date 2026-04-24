const { verifyToken } = require('../services/authService');
const authRepository = require('../repositories/authRepository');

async function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    const error = new Error('Token de autenticação não fornecido');
    error.status = 401;
    return next(error);
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = verifyToken(token);
    const user = await authRepository.findById(decoded.id);

    if (!user) {
      const error = new Error('Usuário não encontrado');
      error.status = 401;
      return next(error);
    }

    req.user = user;
    return next();
  } catch {
    const error = new Error('Token inválido ou expirado');
    error.status = 401;
    return next(error);
  }
}

module.exports = authMiddleware;
