import { clientes } from "../data/clientes";
import type { Cliente } from "../models/cliente.model";


export function obterClientes(): Cliente[] {
  return clientes;
}


export function buscarClientePorId(
  id: number
): Cliente | undefined {

  return clientes.find(
    (cliente) => cliente.id === id
  );

}


export function adicionarCliente(
  cliente: Cliente
): void {

  clientes.push(cliente);

}


export function atualizarCliente(
  id: number,
  dadosAtualizados: Partial<Cliente>
): void {

  const cliente = clientes.find(
    (cliente) => cliente.id === id
  );


  if (cliente) {

    Object.assign(
      cliente,
      dadosAtualizados
    );

  }

}


export function removerCliente(
  id: number
): void {

  const indice = clientes.findIndex(
    (cliente) => cliente.id === id
  );


  if (indice !== -1) {

    clientes.splice(indice, 1);

  }

}