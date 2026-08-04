import { vendas } from "../data/vendas";
import type { Venda } from "../models/venda.model";


export function obterVendas(): Venda[] {
  return vendas;
}


export function buscarVendaPorId(
  id: number
): Venda | undefined {

  return vendas.find(
    (venda) => venda.id === id
  );

}


export function adicionarVenda(
  venda: Venda
): void {

  vendas.push(venda);

}


export function atualizarVenda(
  id: number,
  dadosAtualizados: Partial<Venda>
): void {

  const venda = vendas.find(
    (venda) => venda.id === id
  );


  if (venda) {

    Object.assign(
      venda,
      dadosAtualizados
    );

  }

}


export function removerVenda(
  id: number
): void {

  const indice = vendas.findIndex(
    (venda) => venda.id === id
  );


  if (indice !== -1) {

    vendas.splice(indice, 1);

  }

}