const notFound = (req, res) => {
  res.status(404).json({ error: { message: 'Rota não encontrada', status: 404 } });
};

module.exports = notFound;
