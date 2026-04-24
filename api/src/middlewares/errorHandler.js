/**
 * Middleware centralizado de tratamento de erros.
 * Captura qualquer erro passado via next(err) na aplicação.
 */
const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';

  console.error(`[Error] ${req.method} ${req.originalUrl} → ${status}: ${message}`);

  res.status(status).json({
    error: {
      message,
      status,
    },
  });
};

module.exports = errorHandler;
