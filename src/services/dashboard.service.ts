import { clientes } from "../data/clientes";
import { contas } from "../data/contas";
import { leads } from "../data/leads";
import { vendas } from "../data/vendas";


export function obterResumoDashboard(){

  return {

    clientes: clientes.length,

    contas: contas.length,

    leads: leads.length,

    vendas: vendas.length

  };

}