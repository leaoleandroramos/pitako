const authService = require('../services/authService');

async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      const error = new Error('name, email e password são obrigatórios');
      error.status = 400;
      return next(error);
    }

    if (password.length < 6) {
      const error = new Error('A senha deve ter no mínimo 6 caracteres');
      error.status = 400;
      return next(error);
    }

    const result = await authService.register({ name, email, password });
    return res.status(201).json(result);
  } catch (error) {
    return next(error);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      const error = new Error('email e password são obrigatórios');
      error.status = 400;
      return next(error);
    }

    const result = await authService.login({ email, password });
    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
}

async function me(req, res, next) {
  try {
    // req.user é preenchido pelo middleware de auth
    return res.json({ user: req.user });
  } catch (error) {
    return next(error);
  }
}

module.exports = { register, login, me };
