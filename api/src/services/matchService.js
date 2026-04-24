const matchRepository = require('../repositories/matchRepository');

async function getMatches(date, group, round) {
  // Se há filtros específicos de grupo e rodada
  if (group && round) {
    return matchRepository.findByGroupAndRound(group, parseInt(round));
  }
  
  // Se há apenas filtro de grupo
  if (group) {
    return matchRepository.findByGroup(group);
  }
  
  // Se há apenas filtro de rodada
  if (round) {
    return matchRepository.findByRound(parseInt(round));
  }
  
  // Se há filtro de data
  if (date) {
    return matchRepository.findByDate(date);
  }
  
  // Sem filtros, retorna todos
  return matchRepository.findAll();
}

module.exports = { getMatches };
