// Registro dos equipamentos. Para adicionar um modelo, crie um arquivo em data/printers/ e importe aqui.
import xeroxC602 from './printers/xerox-versalink-c602.js';

export const PRINTERS = [xeroxC602];

// Aparecem na lista como "em breve"
export const UPCOMING = [];

export const SEVERITY = {
  operador: { label: 'Operador', hint: 'O próprio usuário resolve' },
  tecnico: { label: 'Técnico', hint: 'Precisa de técnico de campo' },
  servico: { label: 'Serviço', hint: 'Troca de peça ou modo de serviço' },
};
