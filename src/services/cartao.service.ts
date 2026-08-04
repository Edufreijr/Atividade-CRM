import type { Cartao } from "../models/cartao.model";


const cartoes: Cartao[] = [

  {
    id: 1,
    clienteId: 1,
    numeroFinal: "4589",
    bandeira: "Visa",
    limite: 5000,
    ativo: true
  },

  {
    id: 2,
    clienteId: 2,
    numeroFinal: "7721",
    bandeira: "Mastercard",
    limite: 3000,
    ativo: true
  }

];


export function obterCartoes(): Cartao[] {

  return cartoes;

}