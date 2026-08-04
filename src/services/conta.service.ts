import { contas } from "../data/contas.ts";
import type { Conta } from "../models/conta.model";


export function obterContas(): Conta[] {
  return contas;
}


export function buscarContaPorId(
  id: number
): Conta | undefined {

  return contas.find(
    (conta) => conta.id === id
  );

}


export function adicionarConta(
  conta: Conta
): void {

  contas.push(conta);

}


export function atualizarConta(
  id: number,
  dadosAtualizados: Partial<Conta>
): void {

  const conta = contas.find(
    (conta) => conta.id === id
  );


  if (conta) {

    Object.assign(
      conta,
      dadosAtualizados
    );

  }

}


export function removerConta(
  id: number
): void {

  const indice = contas.findIndex(
    (conta) => conta.id === id
  );


  if (indice !== -1) {

    contas.splice(indice, 1);

  }

}