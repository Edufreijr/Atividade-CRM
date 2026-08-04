import type { Transacao } from "../models/transacao.model";


const transacoes: Transacao[] = [

  {
    id: 1,
    contaId: 1,
    tipo: "Entrada",
    valor: 1500,
    descricao: "Salário",
    data: "03/08/2026"
  },

  {
    id: 2,
    contaId: 1,
    tipo: "Saida",
    valor: 200,
    descricao: "Pagamento cartão",
    data: "03/08/2026"
  }

];


export function obterTransacoes(){

  return transacoes;

}